/* ============================================
   CYBER LEARNING PLATFORM - STORAGE UTILITIES
   Handles all LocalStorage operations
   ============================================ */

const STORAGE_KEYS = {
  users: "cyber_users",
  session: "cyber_session",
  profile: "cyber_profile_",
  adminSession: "cyber_admin_session",
  onboarded: "cyber_onboarded_"
};

/* Shared constant — used by assessment.js and result.js */
const PASS_SCORE = 70;

/* ============ GENERIC HELPERS ============ */

function storageGet(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (e) {
    return fallback;
  }
}

function storageSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.error("Storage error:", e);
    return false;
  }
}

function storageRemove(key) {
  localStorage.removeItem(key);
}

/* ============ USER ACCOUNTS ============ */

function getUsers() {
  return storageGet(STORAGE_KEYS.users, {});
}

function saveUsers(users) {
  return storageSet(STORAGE_KEYS.users, users);
}

function getUserByEmail(email) {
  const users = getUsers();
  const normalized = email ? email.toLowerCase().trim() : "";
  if (users[normalized]) {
    return users[normalized];
  }
  return Object.values(users).find(u => u.email && u.email.toLowerCase() === normalized) || null;
}

function registerUser(name, email, passwordHash, role) {
  const users = getUsers();
  const normalizedEmail = email.toLowerCase().trim();
  if (users[normalizedEmail]) {
    return { success: false, error: "An account with this email already exists." };
  }
  users[normalizedEmail] = {
    name,
    email: normalizedEmail,
    passwordHash,
    role: role || "student",
    dateJoined: new Date().toISOString(),
    lastLogin: null
  };
  saveUsers(users);
  return { success: true };
}

/* ============ SESSION ============ */

function getSession() {
  // Check localStorage first (rememberMe), then sessionStorage (session-only login)
  const persisted = storageGet(STORAGE_KEYS.session, null);
  if (persisted) return persisted;
  try {
    const val = sessionStorage.getItem(STORAGE_KEYS.session);
    return val ? JSON.parse(val) : null;
  } catch (e) {
    return null;
  }
}

function saveSession(email, persist = true) {
  const data = { email, loginTime: new Date().toISOString() };
  if (persist) {
    // rememberMe: store in localStorage so session survives browser close
    return storageSet(STORAGE_KEYS.session, data);
  } else {
    // No rememberMe: store in sessionStorage only (cleared when tab closes)
    try {
      sessionStorage.setItem(STORAGE_KEYS.session, JSON.stringify(data));
      // Remove any stale localStorage session so the two don't conflict
      storageRemove(STORAGE_KEYS.session);
      return true;
    } catch (e) {
      return false;
    }
  }
}

function clearSession() {
  storageRemove(STORAGE_KEYS.session);
  try { sessionStorage.removeItem(STORAGE_KEYS.session); } catch (e) {}
}

function getCurrentUser() {
  const session = getSession();
  if (!session || !session.email) return null;
  const user = getUserByEmail(session.email);
  return user;
}

function isLoggedIn() {
  return !!getCurrentUser();
}

/* ============ PROFILE (per user) ============ */

function getProfileKey(email) {
  return STORAGE_KEYS.profile + btoa(email);
}

function getDefaultProfile() {
  return {
    currentLevel: 1,
    completedTopics: [],
    completedLevels: [],
    assessmentAttempts: [],
    assessmentScores: [],
    achievements: [],
    activityHistory: [],
    notifications: []
  };
}

function getProfile(email) {
  return storageGet(getProfileKey(email), getDefaultProfile());
}

function saveProfile(email, profile) {
  return storageSet(getProfileKey(email), profile);
}

/* ============ ACTIVITY ============ */

function getActivity(email) {
  const profile = getProfile(email);
  return profile.activityHistory || [];
}

function addActivity(email, description, type = "general") {
  const profile = getProfile(email);
  const timestamp = new Date();
  const activity = {
    date: formatDate(timestamp),
    time: timestamp.toISOString(),
    description,
    type
  };
  profile.activityHistory = profile.activityHistory || [];
  profile.activityHistory.unshift(activity);
  if (profile.activityHistory.length > 50) {
    profile.activityHistory = profile.activityHistory.slice(0, 50);
  }
  saveProfile(email, profile);
  return activity;
}

/* ============ ACHIEVEMENTS ============ */

function getAchievements(email) {
  const profile = getProfile(email);
  return profile.achievements || [];
}

function unlockAchievement(email, achievement) {
  const profile = getProfile(email);
  profile.achievements = profile.achievements || [];
  if (!profile.achievements.find(a => a.id === achievement.id)) {
    const timestamp = new Date();
    profile.achievements.push({
      ...achievement,
      unlockedDate: formatDate(timestamp)
    });
    saveProfile(email, profile);
    addNotification(email, `${achievement.icon} Achievement unlocked: ${achievement.name}`, "achievement");
    addActivity(email, `Unlocked achievement: ${achievement.name}`, "achievement");
    return true;
  }
  return false;
}

/* ============ NOTIFICATIONS ============ */

function getNotifications(email) {
  const profile = getProfile(email);
  return profile.notifications || [];
}

function addNotification(email, message, type = "info") {
  const profile = getProfile(email);
  profile.notifications = profile.notifications || [];
  profile.notifications.push({
    id: Date.now(),
    message,
    type,
    date: formatDate(new Date())
  });
  if (profile.notifications.length > 30) {
    profile.notifications = profile.notifications.slice(-30);
  }
  saveProfile(email, profile);
}

function clearNotifications(email) {
  const profile = getProfile(email);
  profile.notifications = [];
  saveProfile(email, profile);
}

/* ============ LEVEL & PROGRESS HELPERS ============ */

/* getLevelById — defined HERE (storage.js) so every page can use it.
   theory.html also defines it in learning.js — that's harmless (same body). */
function getLevelById(levelId) {
  return LEVELS_DATA.find(l => l.id === levelId) || null;
}

function getCurrentLevelIndex(email) {
  const profile = getProfile(email);
  const level = profile.currentLevel || 1;
  return Math.min(level, LEVELS_DATA.length);
}

function getLevelProgress(email, levelId) {
  const profile = getProfile(email);
  const level = LEVELS_DATA.find(l => l.id === levelId);
  if (!level) return 0;
  const topics = level.topics || [];
  if (topics.length === 0) return 0;
  const completedTopicCount = topics.filter(t => profile.completedTopics.includes(t.id)).length;
  return Math.round((completedTopicCount / topics.length) * 100);
}

function getLevelStatus(email, levelId) {
  const profile = getProfile(email);
  // A level is completed if it's in completedLevels
  if (profile.completedLevels.includes(levelId)) return "completed";
  // A level is current if it matches the stored currentLevel AND is unlocked
  if (levelId === (profile.currentLevel || 1) && isLevelUnlocked(email, levelId)) return "current";
  // Everything else is locked
  return "locked";
}

function isLevelUnlocked(email, levelId) {
  const profile = getProfile(email);
  if (levelId === 1) return true;
  return profile.completedLevels.includes(levelId - 1);
}

function getTotalTopics(email) {
  let total = 0;
  LEVELS_DATA.forEach(level => {
    total += (level.topics || []).length;
  });
  return total;
}

function getCompletedTopicCount(email) {
  const profile = getProfile(email);
  return profile.completedTopics.length;
}

function getOverallProgress(email) {
  const totalTopics = getTotalTopics(email);
  if (totalTopics === 0) return 0;
  let weightSum = 0;
  const profile = getProfile(email);
  LEVELS_DATA.forEach(level => {
    const topics = level.topics || [];
    const levelCompleteCount = topics.filter(t => profile.completedTopics.includes(t.id)).length;
    const finished = levelCompleteCount === topics.length && topics.length > 0;
    if (finished) {
      weightSum += topics.length;
    } else {
      weightSum += levelCompleteCount;
    }
  });
  return Math.round((weightSum / totalTopics) * 100);
}

function isAssessmentPassed(email, levelId) {
  const profile = getProfile(email);
  const scores = profile.assessmentScores || [];
  const levelScore = scores.find(s => s.levelId === levelId && s.passed);
  return !!levelScore;
}

function isTheoryComplete(email, levelId) {
  const profile = getProfile(email);
  const level = LEVELS_DATA.find(l => l.id === levelId);
  if (!level || !level.topics || level.topics.length === 0) return false;
  return level.topics.every(t => profile.completedTopics.includes(t.id));
}

/* ============ DATE FORMATTING ============ */

function formatDate(date) {
  const months = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDateShort(date) {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const day = String(date.getDate()).padStart(2, "0");
  return `${day} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

/* ============ SIMPLE HASH (prototype only - NOT production secure) ============ */

function simpleHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  let encoded = (Math.abs(hash)).toString(36);
  let salt = "s";
  let result = "";
  for (let i = 0; i < encoded.length; i++) {
    result += String.fromCharCode(encoded.charCodeAt(i) + i % 5 + 1);
  }
  return salt + result + encoded.length;
}

/* ============ ADMIN SESSION ============ */

function getAdminSession() {
  return storageGet(STORAGE_KEYS.adminSession, null);
}

function saveAdminSession(email) {
  return storageSet(STORAGE_KEYS.adminSession, { email: email.toLowerCase(), loginTime: new Date().toISOString() });
}

function clearAdminSession() {
  storageRemove(STORAGE_KEYS.adminSession);
}

function getCurrentAdminUser() {
  const session = getAdminSession();
  if (!session || !session.email) return null;
  const user = getUserByEmail(session.email);
  if (!user || user.role !== "admin") return null;
  return user;
}

function isAdminLoggedIn() {
  return !!getCurrentAdminUser();
}

function isAdmin(email) {
  const user = getUserByEmail(email);
  return user && user.role === "admin";
}

/* ============ SEEDING: Admin + Demo Students ============ */

function seedAdminAndDemoData() {
  const users = getUsers();

  /* Seed admin account if not present */
  if (!users["admin@example.com"]) {
    users["admin@example.com"] = {
      name: "Platform Admin",
      email: "admin@example.com",
      passwordHash: simpleHash("admin123"),
      role: "admin",
      dateJoined: "2026-07-01T00:00:00.000Z",
      lastLogin: null
    };
    saveUsers(users);
  }

  /* Ensure role is set on admin */
  if (users["admin@example.com"]) {
    users["admin@example.com"].role = "admin";
    saveUsers(users);
  }

  /* Seed demo students if none exist (excluding admin) */
  const studentCount = Object.values(users).filter(u => u.role === "student" || !u.role).length;
  if (studentCount === 0) {
    const demoStudents = [
      { name: "Aarav Sharma", email: "aarav@example.com", password: "demo1234", daysAgo: 45, currentLevel: 3, topicsDone: 12, levels: [1, 2], passedAssess: [1, 2], scoreAvg: 78, activeDaysAgo: 0 },
      { name: "Riya Patel", email: "riya@example.com", password: "demo1234", daysAgo: 40, currentLevel: 2, topicsDone: 7, levels: [1], passedAssess: [1], scoreAvg: 82, activeDaysAgo: 1 },
      { name: "Rahul Kumar", email: "rahul@example.com", password: "demo1234", daysAgo: 50, currentLevel: 1, topicsDone: 2, levels: [], passedAssess: [], scoreAvg: 0, activeDaysAgo: 5 },
      { name: "Priya Singh", email: "priya@example.com", password: "demo1234", daysAgo: 35, currentLevel: 4, topicsDone: 17, levels: [1, 2, 3], passedAssess: [1, 2, 3], scoreAvg: 85, activeDaysAgo: 0 },
      { name: "Arjun Mehta", email: "arjun@example.com", password: "demo1234", daysAgo: 38, currentLevel: 3, topicsDone: 10, levels: [1, 2], passedAssess: [1, 2], scoreAvg: 75, activeDaysAgo: 2 },
      { name: "Sneha Gupta", email: "sneha@example.com", password: "demo1234", daysAgo: 30, currentLevel: 2, topicsDone: 5, levels: [1], passedAssess: [1], scoreAvg: 88, activeDaysAgo: 1 },
      { name: "Vikram Rao", email: "vikram@example.com", password: "demo1234", daysAgo: 55, currentLevel: 1, topicsDone: 3, levels: [], passedAssess: [], scoreAvg: 0, activeDaysAgo: 7 },
      { name: "Ananya Nair", email: "ananya@example.com", password: "demo1234", daysAgo: 25, currentLevel: 5, topicsDone: 22, levels: [1, 2, 3, 4], passedAssess: [1, 2, 3, 4], scoreAvg: 91, activeDaysAgo: 0 },
      { name: "Karan Joshi", email: "karan@example.com", password: "demo1234", daysAgo: 42, currentLevel: 2, topicsDone: 6, levels: [1], passedAssess: [1], scoreAvg: 70, activeDaysAgo: 3 },
      { name: "Meera Desai", email: "meera@example.com", password: "demo1234", daysAgo: 48, currentLevel: 1, topicsDone: 1, levels: [], passedAssess: [], scoreAvg: 0, activeDaysAgo: 8 },
      { name: "Ishaan Verma", email: "ishaan@example.com", password: "demo1234", daysAgo: 28, currentLevel: 3, topicsDone: 11, levels: [1, 2], passedAssess: [1, 2], scoreAvg: 80, activeDaysAgo: 1 },
      { name: "Diya Chopra", email: "diya@example.com", password: "demo1234", daysAgo: 20, currentLevel: 4, topicsDone: 18, levels: [1, 2, 3], passedAssess: [1, 2, 3], scoreAvg: 87, activeDaysAgo: 0 },
      { name: "Rohan Bhat", email: "rohan@example.com", password: "demo1234", daysAgo: 33, currentLevel: 2, topicsDone: 8, levels: [1], passedAssess: [1], scoreAvg: 73, activeDaysAgo: 2 },
      { name: "Nisha Iyer", email: "nisha@example.com", password: "demo1234", daysAgo: 44, currentLevel: 3, topicsDone: 9, levels: [1, 2], passedAssess: [1, 2], scoreAvg: 76, activeDaysAgo: 4 },
      { name: "Aditya Kulkarni", email: "aditya@example.com", password: "demo1234", daysAgo: 15, currentLevel: 5, topicsDone: 24, levels: [1, 2, 3, 4], passedAssess: [1, 2, 3, 4], scoreAvg: 93, activeDaysAgo: 0 }
    ];

    demoStudents.forEach(d => {
      const joinedDate = new Date();
      joinedDate.setDate(joinedDate.getDate() - d.daysAgo);

      const lastLoginDate = new Date();
      lastLoginDate.setDate(lastLoginDate.getDate() - d.activeDaysAgo);
      lastLoginDate.setHours(Math.floor(Math.random() * 12) + 7);

      const userKey = d.email.toLowerCase();
      users[userKey] = {
        name: d.name,
        email: userKey,
        passwordHash: simpleHash(d.password),
        role: "student",
        dateJoined: joinedDate.toISOString(),
        lastLogin: lastLoginDate.toISOString()
      };

      /* Build profile from demo data */
      const profile = { ...getDefaultProfile() };
      profile.currentLevel = d.currentLevel;

      /* Completed topics based on level progress */
      const completedTopics = [];
      const allLevelIds = [1, 2, 3, 4, 5];
      for (const lid of allLevelIds) {
        const lev = LEVELS_DATA.find(l => l.id === lid);
        if (!lev) continue;
        if (d.levels.includes(lid)) {
          lev.topics.forEach(t => completedTopics.push(t.id));
        } else if (lid === d.currentLevel) {
          const topics = lev.topics;
          const doneCount = d.topicsDone - (d.levels.reduce((sum, l) => { const ll = LEVELS_DATA.find(x => x.id === l); return sum + (ll ? ll.topics.length : 0); }, 0));
          topics.slice(0, Math.max(0, doneCount)).forEach(t => completedTopics.push(t.id));
        }
      }
      profile.completedTopics = [...new Set(completedTopics)];
      profile.completedLevels = [...d.levels];

      /* Assessment scores */
      profile.assessmentScores = [];
      profile.assessmentAttempts = [];
      d.passedAssess.forEach((lid, i) => {
        const score = d.scoreAvg + Math.floor(Math.random() * 10 - 5);
        const correct = Math.round(score / 10);
        const attemptsForLevel = i === 0 ? 1 : Math.floor(Math.random() * 2) + 1;
        for (let a = 0; a < attemptsForLevel; a++) {
          const attemptScore = a < attemptsForLevel - 1 ? Math.floor(Math.random() * 25) + 40 : score;
          const correctA = Math.round(attemptScore / 10);
          const passedA = attemptScore >= 70;
          profile.assessmentAttempts.push({
            levelId: lid,
            date: new Date(Date.now() - (attemptsForLevel - a) * 86400000 * 2).toISOString(),
            score: correctA,
            total: 10,
            percentage: attemptScore,
            passed: passedA
          });
        }
        profile.assessmentScores.push({
          levelId: lid,
          score: correct,
          total: 10,
          percentage: Math.min(score, 100),
          passed: true,
          date: new Date().toISOString()
        });
      });

      /* Achievements */
      profile.achievements = [];
      if (profile.completedTopics.length >= 1) profile.achievements.push({ id: "beginner", name: "Cybersecurity Beginner", icon: "🛡️", description: "Complete your first topic.", unlockedDate: formatDate(new Date()) });
      if (profile.completedLevels.includes(1)) profile.achievements.push({ id: "first-level", name: "First Level Completed", icon: "🏆", description: "Complete Level 1.", unlockedDate: formatDate(new Date()) });
      if (profile.assessmentScores.some(s => s.passed)) profile.achievements.push({ id: "first-assessment", name: "First Assessment Passed", icon: "🎯", description: "Pass your first assessment.", unlockedDate: formatDate(new Date()) });
      if (profile.completedTopics.length >= 5) profile.achievements.push({ id: "five-topics", name: "5 Topics Completed", icon: "📚", description: "Complete 5 topics.", unlockedDate: formatDate(new Date()) });
      if (profile.assessmentScores.filter(s => s.passed).length >= 3) profile.achievements.push({ id: "consistent", name: "Consistent Learner", icon: "🔥", description: "Pass 3 assessments.", unlockedDate: formatDate(new Date()) });
      if (profile.completedLevels.includes(5)) profile.achievements.push({ id: "advanced", name: "Advanced Learner", icon: "🚀", description: "Complete Level 5.", unlockedDate: formatDate(new Date()) });

      /* Activity */
      profile.activityHistory = [];
      const activityTypes = [
        "Logged into the platform",
        `Completed topic in Level ${d.currentLevel}`,
        d.passedAssess.length > 0 ? `Passed Level ${d.passedAssess[0]} assessment` : "Started Level 1 theory",
        d.currentLevel > 1 ? `Unlocked Level ${d.currentLevel}` : ""
      ].filter(Boolean);
      activityTypes.forEach((desc, i) => {
        profile.activityHistory.push({
          date: formatDateShort(new Date(Date.now() - i * 86400000 * 3)),
          time: new Date(Date.now() - i * 86400000 * 3).toISOString(),
          description: desc,
          type: "general"
        });
      });

      profile.notifications = [];
      saveProfile(userKey, profile);
    });

    saveUsers(users);
  }
}

/* ============ ADMIN DATA HELPERS ============ */

function getAllStudentsData() {
  const users = getUsers();
  const students = [];
  Object.values(users).forEach(user => {
    if (user.role === "student" || !user.role) {
      const profile = getProfile(user.email);
      const totalTopics = getTotalTopics(user.email);
      const progress = getOverallProgress(user.email);
      students.push({
        name: user.name,
        email: user.email,
        dateJoined: user.dateJoined,
        lastLogin: user.lastLogin,
        currentLevel: profile.currentLevel || 1,
        completedTopics: profile.completedTopics.length,
        totalTopics,
        completedLevels: profile.completedLevels.length,
        progress,
        assessmentScores: profile.assessmentScores || [],
        assessmentAttempts: profile.assessmentAttempts || [],
        achievements: profile.achievements || [],
        activityHistory: profile.activityHistory || []
      });
    }
  });
  return students;
}

function getAdminStats() {
  const students = getAllStudentsData();
  const totalStudents = students.length;
  const sevenDaysAgo = new Date(Date.now() - 7 * 86400000);
  const activeStudents = students.filter(s => {
    if (!s.lastLogin) return false;
    return new Date(s.lastLogin) >= sevenDaysAgo;
  }).length;
  const avgProgress = totalStudents > 0
    ? Math.round(students.reduce((sum, s) => sum + s.progress, 0) / totalStudents)
    : 0;
  const totalAssessments = students.reduce((sum, s) => sum + s.assessmentAttempts.length, 0);
  const levelDistribution = {};
  for (let i = 1; i <= LEVELS_DATA.length; i++) levelDistribution[i] = 0;
  students.forEach(s => {
    if (s.currentLevel >= 1 && s.currentLevel <= LEVELS_DATA.length) {
      levelDistribution[s.currentLevel]++;
    }
  });
  return { totalStudents, activeStudents, avgProgress, totalAssessments, levelDistribution };
}
