/* ============================================
   CYBER LEARNING PLATFORM - PROGRESS PAGE LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("progress");
  setupMobileSidebar();
  renderProgress(user.email.toLowerCase());
});

function renderProgress(email) {
  const container = document.getElementById("progressContent");
  const profile = getProfile(email);
  const overall = getOverallProgress(email);

  /* Overview stats */
  const completedLevels = profile.completedLevels.length;
  const completedTopics = profile.completedTopics.length;
  const totalTopics = getTotalTopics(email);
  const passedAssessments = (profile.assessmentScores || []).filter(s => s.passed).length;
  const currentLevelId = profile.currentLevel || 1;
  const currentLevel = getLevelById(currentLevelId);

  /* Level progress rows */
  let levelRows = "";
  LEVELS_DATA.forEach(level => {
    const status = getLevelStatus(email, level.id);
    const progress = getLevelProgress(email, level.id);
    const finished = isTheoryComplete(email, level.id) && isAssessmentPassed(email, level.id);
    let rowProgress = 0;
    let label = "";
    if (status === "completed" || finished) {
      rowProgress = 100;
      label = "Completed";
    } else if (status === "current") {
      rowProgress = progress;
      label = "Current";
    } else {
      rowProgress = 0;
      label = "Locked";
    }
    levelRows += `
      <div class="level-progress-row">
        <span class="level-progress-name">${level.icon} Level ${level.id} · ${label}</span>
        <div class="progress-bar"><div class="progress-fill" style="width:${rowProgress}%"></div></div>
        <span class="level-progress-percent">${rowProgress}%</span>
      </div>
    `;
  });

  /* Topic progress by level */
  let topicBlocks = "";
  LEVELS_DATA.forEach(level => {
    const topicsHtml = (level.topics || []).map(t => {
      const done = profile.completedTopics.includes(t.id);
      return `
        <div class="topic-progress-item ${done ? 'completed' : ''}">
          <span class="${done ? 'check' : 'pending'}">${done ? '✅' : '○'}</span>
          <span>${escapeHtml(t.title)}</span>
        </div>
      `;
    }).join("");
    topicBlocks += `
      <div class="dashboard-card" style="flex:1;">
        <h3>${level.icon} Level ${level.id} — ${escapeHtml(level.title)}</h3>
        <div class="topic-progress-list">${topicsHtml}</div>
      </div>
    `;
  });

  /* Assessment results */
  let assessmentHtml = "";
  LEVELS_DATA.forEach(level => {
    const scores = (profile.assessmentScores || []).filter(s => s.levelId === level.id);
    const attempts = (profile.assessmentAttempts || []).filter(a => a.levelId === level.id);
    let progress = 0;
    for (const s of scores) progress = Math.max(progress, s.percentage);
    const statusLabel = scores.length === 0 ? "Not Taken" : (scores.some(s => s.passed) ? "Passed" : "Attempted");
    assessmentHtml += `
      <div class="assessment-result-item">
        <div class="result-header">
          <span>Level ${level.id} — ${escapeHtml(level.title)}</span>
          <span class="${scores.some(s => s.passed) ? 'best' : ''}">${statusLabel}</span>
        </div>
        <div class="progress-container" style="margin-bottom:0.3rem;">
          <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
        </div>
        <div class="badge-row">
          <span class="badge-chip">Best: ${progress}%</span>
          <span class="badge-chip">Attempts: ${attempts.length}</span>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div class="progress-overview">
      <div class="overview-item"><div class="value">${overall}%</div><div class="label">Overall Progress</div></div>
      <div class="overview-item"><div class="value">${completedLevels}/${LEVELS_DATA.length}</div><div class="label">Levels Completed</div></div>
      <div class="overview-item"><div class="value">${completedTopics}/${totalTopics}</div><div class="label">Topics Completed</div></div>
      <div class="overview-item"><div class="value">${passedAssessments}</div><div class="label">Assessments Passed</div></div>
      <div class="overview-item"><div class="value">Level ${currentLevelId}</div><div class="label">Current Level</div></div>
    </div>

    <div class="progress-page-grid">
      <div>
        <div class="dashboard-card">
          <h3>Progress by Level</h3>
          ${levelRows}
        </div>
        <div class="dashboard-card">
          <h3>Assessment Results</h3>
          <div class="assessment-results-list">${assessmentHtml}</div>
        </div>
      </div>
      <div>
        <div class="dashboard-card">
          <h3>Topic Breakdown</h3>
          <div class="dashboard-grid stacked">
            ${topicBlocks}
          </div>
        </div>
      </div>
    </div>
  `;
}
