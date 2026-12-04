/* ============================================
   CYBER LEARNING PLATFORM - DASHBOARD LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("dashboard");
  setupMobileSidebar();
  renderDashboard(user);
});

function renderDashboard(user) {
  const email = user.email.toLowerCase();
  const profile = getProfile(email);
  const content = document.getElementById("dashboardContent");

  /* Ensure onboarding activity on first visit */
  const onboardedKey = STORAGE_KEYS.onboarded + btoa(email);
  if (!localStorage.getItem(onboardedKey)) {
    localStorage.setItem(onboardedKey, "true");
  }

  const currentLevelIndex = getCurrentLevelIndex(email);
  const currentLevel = LEVELS_DATA[currentLevelIndex - 1];
  const overallProgress = getOverallProgress(email);
  const completedLevels = profile.completedLevels.length;
  const topicCount = profile.completedTopics.length;
  const currentLevelProgress = getLevelProgress(email, currentLevel.id);
  const theoryComplete = isTheoryComplete(email, currentLevel.id);
  const assessmentPassed = isAssessmentPassed(email, currentLevel.id);

  /* Determine next step */
  let nextStep = "";
  let nextAction = "";
  if (assessmentPassed) {
    nextStep = `You completed Level ${currentLevel.id}. Level ${currentLevel.id + 1 <= LEVELS_DATA.length ? currentLevel.id + 1 : currentLevel.id} is now your focus.`;
    if (currentLevelIndex < LEVELS_DATA.length) {
      nextAction = `Start Level ${currentLevel.id + 1} — ${LEVELS_DATA[currentLevelIndex].title}`;
    } else {
      nextAction = "You've completed all levels! 🎉";
    }
  } else if (theoryComplete) {
    nextStep = "Theory is complete. Time to test your knowledge!";
    nextAction = "Take the Assessment";
  } else {
    const remaining = currentLevel.topics.length - topicCountInLevel(email, currentLevel.id);
    nextStep = `Complete the remaining theory topics in Level ${currentLevel.id}.`;
    nextAction = `Complete ${remaining} more ${remaining === 1 ? "topic" : "topics"} → Take Assessment`;
  }

  const levelStatusList = renderLevelStatusList(email);
  const studentInfo = renderStudentInfo(user, profile);
  const activityList = renderActivityList(profile);
  const achievements = renderAchievementPreview(email);

  content.innerHTML = `
    <!-- Welcome banner -->
    <div class="welcome-banner">
      <div>
        <h2>Welcome back, <span class="text-accent">${escapeHtml(user.name)}</span>! 👋</h2>
        <p>Continue your cybersecurity journey.</p>
      </div>
      <div class="emoji">🛡️</div>
    </div>

    <!-- Stats -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon blue">📊</div>
        <div class="stat-info">
          <div class="stat-value">${overallProgress}%</div>
          <div class="stat-label">Overall Progress</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green">✅</div>
        <div class="stat-info">
          <div class="stat-value">${completedLevels} / ${LEVELS_DATA.length}</div>
          <div class="stat-label">Levels Completed</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon yellow">📚</div>
        <div class="stat-info">
          <div class="stat-value">${topicCount}</div>
          <div class="stat-label">Topics Completed</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon purple">🏆</div>
        <div class="stat-info">
          <div class="stat-value">${achievements.earned}</div>
          <div class="stat-label">Achievements Earned</div>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div>
        <!-- Current Level -->
        <div class="current-level-card">
          <div class="level-label">Current Level · Level ${currentLevel.id}</div>
          <h3>${currentLevel.icon} ${escapeHtml(currentLevel.title)}</h3>
          <div class="progress-container">
            <div class="progress-header">
              <span>Progress</span>
              <span>${currentLevelProgress}%</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" style="width:${currentLevelProgress}%"></div>
            </div>
          </div>
          <div class="level-actions">
            <a href="levels.html" class="btn btn-primary">View Learning Path</a>
            <a href="theory.html?level=${currentLevel.id}" class="btn btn-outline">Open Theory</a>
          </div>
        </div>

        <!-- Next Steps card -->
        <div class="next-steps-card">
          <h3>What Should I Do Next?</h3>
          <p class="text-muted" style="color:var(--text-muted); margin-bottom:1rem;">${escapeHtml(nextStep)}</p>
          <div class="steps-list">
            <div class="step-indicator ${theoryComplete ? 'done' : ''}">
              <div class="step-num">${theoryComplete ? '✓' : '1'}</div>
              <span>${theoryComplete ? 'Complete Theory' : 'Complete All Theory Topics'}</span>
            </div>
            <div class="step-indicator ${theoryComplete && !assessmentPassed ? '' : ''} ${assessmentPassed ? 'done' : ''}">
              <div class="step-num">${assessmentPassed ? '✓' : '2'}</div>
              <span>${assessmentPassed ? 'Assessment Passed' : (theoryComplete ? 'Take the Assessment' : 'Assessment (locked until theory complete)')}</span>
            </div>
            <div class="step-indicator ${assessmentPassed ? 'done' : ''}">
              <div class="step-num">${assessmentPassed ? '✓' : '3'}</div>
              <span>Unlock Next Level</span>
            </div>
          </div>
          <div class="mt-3">
            ${theoryComplete && !assessmentPassed ? '<a href="assessment.html?level=' + currentLevel.id + '" class="btn btn-success">Start Assessment</a>' : '<a href="levels.html" class="btn btn-primary">Continue Learning</a>'}
          </div>
        </div>

        <!-- Level Progress list -->
        <div class="dashboard-card">
          <h3>Level Progress</h3>
          <div class="level-status-list">
            ${levelStatusList}
          </div>
        </div>
      </div>

      <div>
        <!-- Student info -->
        <div class="dashboard-card">
          <h3>Student Information</h3>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">👤</div>
              <div>
                <div class="info-label">Name</div>
                <div class="info-value">${escapeHtml(user.name)}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">📧</div>
              <div>
                <div class="info-label">Email</div>
                <div class="info-value">${escapeHtml(user.email)}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">🗺️</div>
              <div>
                <div class="info-label">Current Level</div>
                <div class="info-value">Level ${currentLevel.id} — ${escapeHtml(currentLevel.title)}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">📅</div>
              <div>
                <div class="info-label">Joined</div>
                <div class="info-value">${formatDate(new Date(user.dateJoined))}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">🕐</div>
              <div>
                <div class="info-label">Last Login</div>
                <div class="info-value">${user.lastLogin ? formatDate(new Date(user.lastLogin)) : 'First login'}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent activity -->
        <div class="dashboard-card">
          <h3>Recent Activity</h3>
          <div class="activity-list">
            ${activityList}
          </div>
        </div>

        <!-- Achievement preview -->
        <div class="dashboard-card">
          <h3>Achievements</h3>
          ${achievements.html}
          <div class="mt-3">
            <a href="achievements.html" class="btn btn-outline btn-block">View All Achievements</a>
          </div>
        </div>
      </div>
    </div>
  `;
}

function topicCountInLevel(email, levelId) {
  const profile = getProfile(email);
  const level = LEVELS_DATA.find(l => l.id === levelId);
  if (!level) return 0;
  return level.topics.filter(t => profile.completedTopics.includes(t.id)).length;
}

function renderLevelStatusList(email) {
  let html = "";
  LEVELS_DATA.forEach(level => {
    const status = getLevelStatus(email, level.id);
    if (status === "completed") {
      html += `
        <div class="level-status-item completed">
          <span class="status-icon">✅</span>
          <span class="status-name">Level ${level.id} — ${escapeHtml(level.title)}</span>
          <span class="status-badge completed">Completed</span>
        </div>`;
    } else if (status === "current") {
      html += `
        <div class="level-status-item current">
          <span class="status-icon">▶</span>
          <span class="status-name">Level ${level.id} — ${escapeHtml(level.title)}</span>
          <span class="status-badge current">Current</span>
        </div>`;
    } else {
      html += `
        <div class="level-status-item locked">
          <span class="status-icon">🔒</span>
          <span class="status-name">Level ${level.id} — ${escapeHtml(level.title)}</span>
          <span class="status-badge locked">Locked</span>
        </div>`;
    }
  });
  return html;
}

function renderStudentInfo(user, profile) {
  return `
    <div class="info-item">
      <div class="info-icon">👤</div>
      <div>
        <div class="info-label">Name</div>
        <div class="info-value">${escapeHtml(user.name)}</div>
      </div>
    </div>
    <div class="info-item">
      <div class="info-icon">📧</div>
      <div>
        <div class="info-label">Email</div>
        <div class="info-value">${escapeHtml(user.email)}</div>
      </div>
    </div>
    <div class="info-item">
      <div class="info-icon">📅</div>
      <div>
        <div class="info-label">Joined</div>
        <div class="info-value">${formatDate(new Date(user.dateJoined))}</div>
      </div>
    </div>
    <div class="info-item">
      <div class="info-icon">🕐</div>
      <div>
        <div class="info-label">Last Login</div>
        <div class="info-value">${user.lastLogin ? formatDate(new Date(user.lastLogin)) : 'First login'}</div>
      </div>
    </div>
  `;
}

function renderActivityList(profile) {
  const activities = profile.activityHistory || [];
  if (activities.length === 0) {
    return '<div class="text-muted" style="color:var(--text-muted); text-align:center; padding:1rem;">No activity yet. Start learning to see your activity here!</div>';
  }
  return activities.slice(0, 10).map(a => `
    <div class="activity-item">
      <span class="activity-date">${escapeHtml(a.date)}</span>
      <span class="activity-desc">${escapeHtml(a.description)}</span>
    </div>
  `).join("");
}

function renderAchievementPreview(email) {
  const profile = getProfile(email);
  const earned = profile.achievements || [];
  const total = ACHIEVEMENTS.length;
  const recent = earned.slice(-3).reverse();
  let html = "";
  if (recent.length === 0) {
    html = '<div class="text-muted" style="color:var(--text-muted); font-size:0.9rem;">Complete topics and assessments to earn achievements.</div>';
  } else {
    html = recent.map(a => `
      <div class="level-status-item completed" style="margin-bottom:0.5rem;">
        <span class="status-icon">${a.icon}</span>
        <span class="status-name">${escapeHtml(a.name)}</span>
        <span class="status-badge completed">Earned</span>
      </div>
    `).join("");
  }
  return { earned: earned.length, html };
}
