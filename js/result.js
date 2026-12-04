/* ============================================
   CYBER LEARNING PLATFORM - RESULT PAGE LOGIC
   ============================================ */

// PASS_SCORE is defined in storage.js (shared constant — do not redefine here)

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("levels");
  setupMobileSidebar();

  const params = new URLSearchParams(window.location.search);
  const levelId = parseInt(params.get("level")) || 1;
  renderResult(user.email.toLowerCase(), levelId);
});

function renderResult(email, levelId) {
  const container = document.getElementById("resultContent");
  const level = getLevelById(levelId);
  const profile = getProfile(email);

  const attempts = (profile.assessmentAttempts || []).filter(a => a.levelId === levelId);
  const latestAttempt = attempts[attempts.length - 1];

  if (!latestAttempt) {
    container.innerHTML = `
      <div class="modal-box" style="margin:4rem auto; max-width:400px; text-align:center;">
        <h3>No Result Found</h3>
        <p>You haven't taken this assessment yet.</p>
        <a href="assessment.html?level=${levelId}" class="btn btn-primary">Take Assessment</a>
      </div>
    `;
    return;
  }

  const percent = latestAttempt.percentage;
  const score = latestAttempt.score;
  const total = latestAttempt.total;
  // Use completedLevels (not latestAttempt.passed) — if a student already
  // passed this level then retakes and scores below 70%, the result page
  // must still show PASSED and keep the "Start Next Level" button.
  const isPassedResult = profile.completedLevels.includes(levelId);
  const nextLevel = levelId + 1;

  const attemptsHtml = attempts.slice().reverse().map((a, i, arr) => {
    const idx = arr.length - i;
    return `
      <div class="attempt-item">
        <span>Attempt ${idx} · ${formatDate(new Date(a.date))}</span>
        <span class="${a.passed ? 'passed' : 'failed'}">${a.score}/${a.total} (${a.percentage}%) · ${a.passed ? '✓ Passed' : '✗ Failed'}</span>
      </div>
    `;
  }).join("");

  let actionsHtml = "";
  if (isPassedResult) {
    if (nextLevel <= LEVELS_DATA.length) {
      actionsHtml = `
        <a href="theory.html?level=${nextLevel}" class="btn btn-primary">Start Level ${nextLevel}</a>
        <a href="dashboard.html" class="btn btn-outline">Go to Dashboard</a>
      `;
    } else {
      actionsHtml = `
        <a href="dashboard.html" class="btn btn-primary">Go to Dashboard</a>
        <a href="progress.html" class="btn btn-outline">View Progress</a>
      `;
    }
  } else {
    actionsHtml = `
      <a href="assessment.html?level=${levelId}" class="btn btn-primary">Retake Assessment</a>
      <a href="theory.html?level=${levelId}" class="btn btn-outline">Review Theory</a>
      <a href="dashboard.html" class="btn btn-outline">Go to Dashboard</a>
    `;
  }

  container.innerHTML = `
    <a href="${isPassedResult ? 'levels.html' : 'assessment.html?level=' + levelId}" class="back-link">← Back</a>
    <div class="result-card">
      <div class="result-icon">${isPassedResult ? '🎉' : '😔'}</div>
      <h2 class="${isPassedResult ? 'passed' : 'failed'}">${isPassedResult ? 'PASSED' : 'NOT PASSED'}</h2>
      <p class="text-muted" style="color:var(--text-muted);">Level ${levelId} — ${escapeHtml(level.title)}</p>

      <div class="score-display">
        <div class="score-circle ${isPassedResult ? 'passed' : 'failed'}">
          <div class="score-percent">${percent}%</div>
          <div class="score-detail">${score} / ${total}</div>
        </div>
        <p class="score-info">Score: ${score} / ${total}</p>
        <p class="score-info">Percentage: ${percent}%</p>
        <p class="score-info">Passing Score: ${PASS_SCORE}%</p>
      </div>

      <div class="result-message ${isPassedResult ? 'passed' : 'failed'}">
        ${isPassedResult
          ? (nextLevel <= LEVELS_DATA.length
              ? `Level ${nextLevel} is now unlocked! 🚀`
              : 'Congratulations — you completed all levels! 🏆')
          : 'Review the theory and try again.'}
      </div>

      <div class="result-actions">
        ${actionsHtml}
      </div>

      <div class="attempt-list">
        <h3 style="margin-bottom:1rem;">Attempt History</h3>
        ${attemptsHtml}
      </div>
    </div>
  `;
}
