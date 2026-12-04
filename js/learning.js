/* ============================================
   CYBER LEARNING PLATFORM - THEORY (LEARNING) LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("levels");
  setupMobileSidebar();

  const params = new URLSearchParams(window.location.search);
  const levelId = parseInt(params.get("level")) || 1;
  const topicId = params.get("topic");

  if (topicId) {
    renderTopicDetail(user.email.toLowerCase(), levelId, topicId);
  } else {
    renderTheoryTopics(user.email.toLowerCase(), levelId);
  }
});

function getLevelById(levelId) {
  return LEVELS_DATA.find(l => l.id === levelId);
}

function renderTheoryTopics(email, levelId) {
  const container = document.getElementById("theoryContent");
  const level = getLevelById(levelId);
  if (!level) {
    container.innerHTML = '<p class="text-center text-muted">Level not found.</p>';
    return;
  }

  const profile = getProfile(email);
  const topics = level.topics || [];
  const completedCount = topics.filter(t => profile.completedTopics.includes(t.id)).length;
  const progress = Math.round((completedCount / topics.length) * 100);
  const theoryComplete = completedCount === topics.length;

  const topicCards = topics.map((topic, index) => {
    const isCompleted = profile.completedTopics.includes(topic.id);
    return `
      <div class="topic-card ${isCompleted ? 'completed' : ''}" onclick="location.href='theory.html?level=${level.id}&topic=${topic.id}'">
        <div class="topic-status">${isCompleted ? '✅' : '○'}</div>
        <h3>${index + 1}. ${escapeHtml(topic.title)}</h3>
        <p>${escapeHtml((topic.content.intro || "").substring(0, 100))}...</p>
        <div class="topic-duration">⏱️ ~5 min read</div>
      </div>
    `;
  }).join("");

  let assessmentBlock = "";
  if (theoryComplete) {
    const passed = isAssessmentPassed(email, level.id);
    assessmentBlock = `
      <div class="dashboard-card" style="margin-top:2rem;">
        <h3>✓ Theory Completed</h3>
        <p class="text-muted" style="color:var(--text-muted);">
          ${passed
            ? 'You have already passed the assessment for this level.'
            : 'Assessment Unlocked 🔓 · Test your knowledge now!'}
        </p>
        <div class="mt-2">
          ${passed
            ? '<a href="assessment.html?level=' + level.id + '" class="btn btn-outline">Retake Assessment</a>'
            : '<a href="assessment.html?level=' + level.id + '" class="btn btn-success">Start Assessment</a>'}
        </div>
      </div>
    `;
  } else {
    assessmentBlock = `
      <div class="dashboard-card" style="margin-top:2rem;">
        <h3>🔒 Assessment Locked</h3>
        <p class="text-muted" style="color:var(--text-muted);">Complete all ${topics.length} topics above to unlock the assessment for Level ${level.id}.</p>
      </div>
    `;
  }

  container.innerHTML = `
    <a href="levels.html" class="back-link">← Back to Learning Path</a>
    <div class="theory-header">
      <div class="level-tag">Level ${level.id}</div>
      <h1>${level.icon} ${escapeHtml(level.title)}</h1>
      <p>${escapeHtml(level.description)}</p>
    </div>

    <div class="dashboard-card theory-progress-bar">
      <h3>Theory Progress</h3>
      <div class="progress-container">
        <div class="progress-header">
          <span>${completedCount} / ${topics.length} Topics Completed</span>
          <span>${progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${progress}%"></div>
        </div>
      </div>
    </div>

    <div class="topics-list">
      ${topicCards}
    </div>

    ${assessmentBlock}
  `;
}

function renderTopicDetail(email, levelId, topicId) {
  const container = document.getElementById("theoryContent");
  const level = getLevelById(levelId);
  if (!level) {
    container.innerHTML = '<p class="text-center text-muted">Level not found.</p>';
    return;
  }

  if (!isLevelUnlocked(email, levelId)) {
    container.innerHTML = `
      <div class="modal-box" style="margin:4rem auto; max-width:400px; text-align:center;">
        <h3>🔒 Level Locked</h3>
        <p>Complete the previous level to unlock this level.</p>
        <a href="levels.html" class="btn btn-primary">Go to Learning Path</a>
      </div>
    `;
    return;
  }

  const topic = level.topics.find(t => t.id === topicId) || level.topics[0];
  if (!topic) {
    container.innerHTML = '<p class="text-center text-muted">Topic not found.</p>';
    return;
  }

  const profile = getProfile(email);
  const isCompleted = profile.completedTopics.includes(topic.id);
  const topicIndex = level.topics.findIndex(t => t.id === topic.id);
  const prevTopic = topicIndex > 0 ? level.topics[topicIndex - 1] : null;
  const nextTopic = topicIndex < level.topics.length - 1 ? level.topics[topicIndex + 1] : null;

  const content = topic.content;
  const keyConceptCards = (content.keyConcepts || []).map(kc => `
    <div class="key-concept-card">
      <h4>${escapeHtml(kc.term)}</h4>
      <p>${escapeHtml(kc.definition)}</p>
    </div>
  `).join("");

  const importantPoints = (content.importantPoints || []).map(ip => `<li>${escapeHtml(ip)}</li>`).join("");

  container.innerHTML = `
    <a href="theory.html?level=${level.id}" class="back-link">← Back to Topics</a>
    <div class="topic-detail-content">
      <div class="level-tag" style="color:var(--accent); font-size:0.85rem; font-weight:600; text-transform:uppercase; letter-spacing:1px; margin-bottom:0.5rem;">Level ${level.id} · Topic ${topicIndex + 1} of ${level.topics.length}</div>
      <h1>${escapeHtml(topic.title)}</h1>

      <div class="intro-box">
        <p>${escapeHtml(content.intro)}</p>
      </div>

      <div class="topic-section">
        <h3>📖 Explanation</h3>
        <p>${escapeHtml(content.explanation)}</p>
      </div>

      <div class="topic-section">
        <h3>🔑 Key Concepts</h3>
        <div class="key-concepts-grid">${keyConceptCards}</div>
      </div>

      <div class="topic-section">
        <h3>⭐ Important Points</h3>
        <ul class="important-list">${importantPoints}</ul>
      </div>

      <div class="summary-box">
        <h3>📌 Summary</h3>
        <p>${escapeHtml(content.summary)}</p>
      </div>

      <div class="topic-nav">
        ${prevTopic
          ? `<a href="theory.html?level=${level.id}&topic=${prevTopic.id}" class="btn btn-outline">← Previous</a>`
          : '<span></span>'}
        <button class="btn btn-success mark-complete-btn ${isCompleted ? 'done' : ''}" id="markCompleteBtn" onclick="markTopicComplete(${level.id}, '${topic.id}')">
          ${isCompleted ? '✓ Completed' : 'Mark Topic as Completed'}
        </button>
        ${nextTopic
          ? `<a href="theory.html?level=${level.id}&topic=${nextTopic.id}" class="btn btn-primary">Next →</a>`
          : '<a href="theory.html?level=' + level.id + '" class="btn btn-primary">Back to Topics</a>'}
      </div>
    </div>
  `;
}

function markTopicComplete(levelId, topicId) {
  const user = getCurrentUser();
  if (!user) return;
  const email = user.email.toLowerCase();

  const profile = getProfile(email);
  if (profile.completedTopics.includes(topicId)) {
    showToast("Topic already completed.", "info");
    return;
  }

  profile.completedTopics.push(topicId);
  saveProfile(email, profile);
  addActivity(email, `Completed topic: ${topicId}`, "topic");

  const level = getLevelById(levelId);
  const topic = level.topics.find(t => t.id === topicId);
  showToast(`Topic completed: ${topic.title}`, "success", "✅");

  /* Check if assessment got unlocked */
  if (isTheoryComplete(email, levelId)) {
    showToast(`Assessment unlocked for Level ${levelId}! 🔓`, "success", "🔓");
    addActivity(email, `Completed ${level.title} theory — assessment unlocked`, "topic");
  }

  checkAchievements(email);

  renderTopicDetail(email, levelId, topicId);
}
