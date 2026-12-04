/* ============================================
   CYBER LEARNING PLATFORM - LEVELS PAGE LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("levels");
  setupMobileSidebar();
  renderLevels(user.email.toLowerCase());
});

function renderLevels(email) {
  const container = document.getElementById("levelsContent");

  const profile = getProfile(email);
  const overallProgress = getOverallProgress(email);
  const completedLevels = profile.completedLevels.length;
  const totalLevels = LEVELS_DATA.length;
  const totalTopicsDone = profile.completedTopics.length;
  const totalTopics = getTotalTopics(email);

  /* ---- Summary banner ---- */
  const summaryHtml = `
    <div class="current-level-card" style="margin-bottom:2rem;">
      <div class="level-label">Your Learning Journey</div>
      <h3 style="margin-bottom:1rem;">
        ${completedLevels === totalLevels
          ? '🏆 All Levels Completed!'
          : `Level ${profile.currentLevel || 1} of ${totalLevels} — ${LEVELS_DATA.find(l => l.id === (profile.currentLevel || 1))?.title || ''}`}
      </h3>
      <div class="progress-container">
        <div class="progress-header">
          <span>${totalTopicsDone} / ${totalTopics} topics completed · ${completedLevels} / ${totalLevels} levels passed</span>
          <span>${overallProgress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${overallProgress}%"></div>
        </div>
      </div>
    </div>
  `;

  /* ---- Level cards ---- */
  let cardsHtml = '<div class="levels-grid">';

  LEVELS_DATA.forEach(level => {
    const status = getLevelStatus(email, level.id);
    const progress = getLevelProgress(email, level.id);
    const topicCount = (level.topics || []).length;
    const completedTopicCount = (level.topics || []).filter(t =>
      profile.completedTopics.includes(t.id)
    ).length;
    const theoryComplete = isTheoryComplete(email, level.id);
    const assessmentPassed = isAssessmentPassed(email, level.id);

    let statusHtml = "";
    let bodyHtml = "";
    let cardClass = "";

    if (status === "completed") {
      cardClass = "completed";
      statusHtml = `<div class="level-status-banner completed">✓ COMPLETED</div>`;
      bodyHtml = `
        <div class="progress-container" style="margin-bottom:0.8rem;">
          <div class="progress-header"><span>Progress</span><span>100%</span></div>
          <div class="progress-bar"><div class="progress-fill green" style="width:100%"></div></div>
        </div>
        <p style="color:var(--success); font-size:0.85rem; margin-bottom:1rem;">
          ✅ ${topicCount}/${topicCount} topics · Assessment passed
        </p>
        <div class="level-actions">
          <a href="theory.html?level=${level.id}" class="btn btn-outline btn-block">Review Theory</a>
        </div>
      `;

    } else if (status === "current") {
      cardClass = "current";
      statusHtml = `<div class="level-status-banner current">▶ CURRENT LEVEL</div>`;

      /* Decide the primary CTA */
      let ctaBtn = "";
      if (theoryComplete && assessmentPassed) {
        /* Shouldn't happen (would be "completed") but guard anyway */
        ctaBtn = `<a href="theory.html?level=${level.id}" class="btn btn-outline btn-block">Review Level</a>`;
      } else if (theoryComplete) {
        /* Theory done — go straight to assessment */
        ctaBtn = `
          <a href="assessment.html?level=${level.id}" class="btn btn-success btn-block">Start Assessment 🚀</a>
          <a href="theory.html?level=${level.id}" class="btn btn-outline btn-block" style="margin-top:0.5rem;">Review Theory</a>
        `;
      } else {
        /* Still working through theory */
        ctaBtn = `<a href="theory.html?level=${level.id}" class="btn btn-primary btn-block">Continue Theory →</a>`;
      }

      bodyHtml = `
        <div class="progress-container" style="margin-bottom:0.8rem;">
          <div class="progress-header"><span>Theory Progress</span><span>${progress}%</span></div>
          <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
        </div>
        <p class="level-topic-count" style="margin-bottom:0.8rem;">
          ${completedTopicCount} / ${topicCount} topics completed
        </p>
        ${theoryComplete
          ? `<p style="color:var(--success); font-size:0.85rem; margin-bottom:0.8rem;">✓ Theory complete · Assessment unlocked 🔓</p>`
          : `<p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:0.8rem;">Complete all ${topicCount} topics to unlock assessment</p>`
        }
        <div class="level-actions">${ctaBtn}</div>
      `;

    } else {
      /* Locked */
      cardClass = "locked";
      statusHtml = `<div class="level-status-banner locked">🔒 LOCKED</div>`;
      bodyHtml = `
        <p class="level-locked-msg" style="margin-bottom:0.5rem;">
          Complete Level ${level.id - 1} and pass its assessment to unlock this level.
        </p>
      `;
    }

    cardsHtml += `
      <div class="level-card ${cardClass}">
        <span class="level-number">Level ${level.id}</span>
        <div class="level-card-icon">${level.icon}</div>
        <h3>${escapeHtml(level.title)}</h3>
        <p>${escapeHtml(level.description)}</p>
        <p class="level-topic-count"><span class="topic-count">${topicCount}</span> topics</p>
        ${statusHtml}
        ${bodyHtml}
      </div>
    `;
  });

  cardsHtml += '</div>';

  container.innerHTML = summaryHtml + cardsHtml;
}
