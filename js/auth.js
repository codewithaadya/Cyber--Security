/* ============================================
   CYBER LEARNING PLATFORM - AUTH & SHARED UTILITIES
   ============================================ */

/* ============ AUTHENTICATION ============ */

function handleLogin(email, password, rememberMe = true) {
  if (!email || !password) {
    return { success: false, error: "Please enter both email and password." };
  }

  const user = getUserByEmail(email);
  if (!user) {
    return { success: false, error: "No account found with this email. Please register first." };
  }

  const passwordHash = simpleHash(password);
  if (user.passwordHash !== passwordHash) {
    return { success: false, error: "Invalid email or password." };
  }

  saveSession(user.email, rememberMe);
  user.lastLogin = new Date().toISOString();
  updateUser(user);

  return { success: true, user };
}

function handleRegister(name, email, password, confirmPassword) {
  if (!name || !email || !password || !confirmPassword) {
    return { success: false, error: "Please fill in all fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters." };
  }

  if (password !== confirmPassword) {
    return { success: false, error: "Passwords do not match." };
  }

  const result = registerUser(name.trim(), email, simpleHash(password), "student");
  if (!result.success) {
    return result;
  }

  return { success: true };
}

function handleLogout() {
  clearSession();
  window.location.href = "login.html";
}

function updateUser(updatedUser) {
  const users = getUsers();
  users[updatedUser.email.toLowerCase()] = updatedUser;
  saveUsers(users);
}

/* ============ AUTH GUARD ============ */

function requireAuth() {
  if (!isLoggedIn()) {
    window.location.href = "login.html";
    return null;
  }
  return getCurrentUser();
}

function requireStudent() {
  const user = requireAuth();
  if (user && user.role === "admin") {
    window.location.href = "admin-dashboard.html";
    return null;
  }
  return user;
}

function requireAdmin() {
  const admin = getCurrentAdminUser();
  if (!admin) {
    window.location.href = "admin-login.html";
    return null;
  }
  return admin;
}

function adminLogout() {
  clearAdminSession();
  window.location.href = "admin-login.html";
}

function redirectIfLoggedIn() {
  if (isLoggedIn()) {
    window.location.href = "dashboard.html";
    return true;
  }
  return false;
}

/* ============ TOAST NOTIFICATIONS ============ */

function showToast(message, type = "info", icon = null) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const icons = { success: "✅", error: "❌", warning: "⚠️", info: "ℹ️", achievement: "🏆", unlock: "🚀" };

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icon || icons[type] || "ℹ️"}</span>
    <span class="toast-message">${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("removing");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* ============ ACHIEVEMENT DEFINITIONS & CHECKING ============ */

const ACHIEVEMENTS = [
  { id: "beginner", name: "Cybersecurity Beginner", icon: "🛡️", description: "Complete your first topic.", check: (p) => p.completedTopics.length >= 1 },
  { id: "first-level", name: "First Level Completed", icon: "🏆", description: "Complete Level 1.", check: (p) => p.completedLevels.includes(1) },
  { id: "first-assessment", name: "First Assessment Passed", icon: "🎯", description: "Pass your first assessment.", check: (p) => (p.assessmentScores || []).some(s => s.passed) },
  { id: "five-topics", name: "5 Topics Completed", icon: "📚", description: "Complete 5 topics.", check: (p) => p.completedTopics.length >= 5 },
  { id: "consistent", name: "Consistent Learner", icon: "🔥", description: "Pass 3 assessments.", check: (p) => (p.assessmentScores || []).filter(s => s.passed).length >= 3 },
  { id: "advanced", name: "Advanced Learner", icon: "🚀", description: "Complete Level 5.", check: (p) => p.completedLevels.includes(5) }
];

function checkAchievements(email) {
  const profile = getProfile(email);
  let unlockedAny = false;
  ACHIEVEMENTS.forEach(ach => {
    if (ach.check(profile)) {
      const unlocked = unlockAchievement(email, ach);
      if (unlocked) unlockedAny = true;
    }
  });
  return unlockedAny;
}

/* ============ NAVBAR BUILDER (Public pages) ============ */

function buildNavbar(active) {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  // Use innerHTML (not outerHTML) so the <header> semantic landmark is preserved.
  navbar.innerHTML = `
    <div class="nav-brand">
      <span class="shield">🛡️</span>
      <span>Cyber<span class="highlight">Learn</span></span>
    </div>
    <button class="hamburger" onclick="toggleMobileNav()">☰</button>
    <div class="nav-links">
      <a href="index.html" class="${active === 'home' ? 'active' : ''}">Home</a>
      <a href="about.html" class="${active === 'about' ? 'active' : ''}">About</a>
      <a href="levels.html" class="${active === 'levels' ? 'active' : ''}">Learning Path</a>
    </div>
    <div class="nav-auth">
      <a href="admin-login.html" class="btn btn-outline btn-sm" style="color:#e74c3c; border-color:#e74c3c;">Admin</a>
      <a href="login.html" class="btn btn-outline btn-sm">Login</a>
      <a href="register.html" class="btn btn-primary btn-sm">Register</a>
    </div>
  `;
}

function toggleMobileNav() {
  const navLinks = document.querySelector(".nav-links");
  if (navLinks) navLinks.classList.toggle("show");
}

/* ============ SIDEBAR BUILDER (Dashboard pages) ============ */

function buildSidebar(active) {
  const sidebar = document.querySelector(".sidebar");
  if (!sidebar) return;

  const user = getCurrentUser();
  if (!user) return;

  const initial = user.name ? user.name.charAt(0).toUpperCase() : "S";

  const menuItems = [
    { name: "Dashboard", icon: "📊", url: "dashboard.html", key: "dashboard" },
    { name: "Learning Path", icon: "🗺️", url: "levels.html", key: "levels" },
    { name: "My Progress", icon: "📈", url: "progress.html", key: "progress" },
    { name: "Achievements", icon: "🏆", url: "achievements.html", key: "achievements" },
    { name: "Resources", icon: "📚", url: "resources.html", key: "resources" },
    { name: "Glossary", icon: "📖", url: "glossary.html", key: "glossary" },
    { name: "Profile", icon: "👤", url: "profile.html", key: "profile" }
  ];

  const menuHtml = menuItems.map(item => `
    <a href="${item.url}" class="${active === item.key ? 'active' : ''}">
      <span class="nav-icon">${item.icon}</span>
      <span>${item.name}</span>
    </a>
  `).join("");

  sidebar.innerHTML = `
    <div class="sidebar-brand">
      <span class="shield">🛡️</span>
      <span>Cyber<span class="highlight">Learn</span></span>
    </div>
    <nav class="sidebar-nav">
      ${menuHtml}
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        <div class="user-avatar">${initial}</div>
        <div class="user-info">
          <div class="name">${escapeHtml(user.name)}</div>
          <div class="email">${escapeHtml(user.email)}</div>
        </div>
      </div>
      <button class="logout-btn" onclick="handleLogout()">Logout</button>
    </div>
  `;
}

function setupMobileSidebar() {
  const mainContent = document.querySelector(".main-content");
  if (!mainContent) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "mobile-sidebar-toggle";
  toggleBtn.innerHTML = "☰ Menu";
  toggleBtn.onclick = () => {
    const sidebar = document.querySelector(".sidebar");
    const overlay = document.querySelector(".sidebar-overlay");
    sidebar.classList.toggle("show");
    if (overlay) overlay.classList.toggle("show");
  };
  mainContent.prepend(toggleBtn);
}

/* ============ ESCAPE HTML ============ */

function escapeHtml(str) {
  if (!str) return "";
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ============ INIT ============ */

document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  if (sidebar) {
    const overlay = document.createElement("div");
    overlay.className = "sidebar-overlay";
    document.body.appendChild(overlay);
    overlay.addEventListener("click", () => {
      sidebar.classList.remove("show");
      overlay.classList.remove("show");
    });
  }
});
