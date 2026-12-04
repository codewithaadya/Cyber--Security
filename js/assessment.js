/* ============================================
   CYBER LEARNING PLATFORM - ASSESSMENT LOGIC
   ============================================ */

// PASS_SCORE is defined in storage.js (shared constant — do not redefine here)

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("levels");
  setupMobileSidebar();

  const params = new URLSearchParams(window.location.search);
  const levelId = parseInt(params.get("level")) || 1;
  renderAssessment(user.email.toLowerCase(), levelId);
});

function getLevelQuestions(levelId) {
  const level = QUESTIONS_DATA.levels.find(l => l.id === levelId);
  if (!level) return [];
  return level.questions || [];
}

function renderAssessment(email, levelId) {
  const container = document.getElementById("assessmentContent");
  const level = getLevelById(levelId);

  if (!level) {
    container.innerHTML = '<p class="text-center text-muted">Level not found.</p>';
    return;
  }

  /* Locked level check */
  if (!isLevelUnlocked(email, levelId)) {
    container.innerHTML = `
      <div class="modal-box" style="margin:4rem auto; max-width:400px; text-align:center;">
        <h3>🔒 Level Locked</h3>
        <p>Complete the previous level to access this assessment.</p>
        <a href="levels.html" class="btn btn-primary">Go to Learning Path</a>
      </div>
    `;
    return;
  }

  /* Theory must be complete */
  if (!isTheoryComplete(email, levelId)) {
    container.innerHTML = `
      <a href="theory.html?level=${levelId}" class="back-link">← Back to Theory</a>
      <div class="modal-box" style="margin:4rem auto; max-width:400px; text-align:center;">
        <h3>🔒 Assessment Locked</h3>
        <p>Complete all theory topics in Level ${levelId} to unlock the assessment.</p>
        <a href="theory.html?level=${levelId}" class="btn btn-primary">Complete Theory</a>
      </div>
    `;
    return;
  }

  const questions = getLevelQuestions(levelId);

  container.innerHTML = `
    <a href="theory.html?level=${levelId}" class="back-link">← Back to Theory</a>
    <div class="assessment-container">
      <div class="assessment-header">
        <h1>Level ${levelId} Assessment</h1>
        <p>${escapeHtml(level.title)} · ${questions.length} questions · Pass at ${PASS_SCORE}%</p>
      </div>

      <div class="assessment-progress">
        <div class="progress-header">
          <span id="questionProgress">Question 1 of ${questions.length}</span>
          <span id="progressPercent">0%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" id="progressFill" style="width:0%"></div>
        </div>
      </div>

      <div class="question-card" id="questionCard"></div>

      <div class="assessment-nav">
        <button class="btn btn-outline" id="prevBtn" onclick="prevQuestion()">← Previous</button>
        <button class="btn btn-primary" id="nextBtn" onclick="nextOrSubmit()">Next →</button>
      </div>
    </div>
  `;

  window.__assessment = {
    email,
    levelId,
    questions,
    answers: new Array(questions.length).fill(null),
    currentIndex: 0
  };

  renderQuestion();
}

function renderQuestion() {
  const s = window.__assessment;
  if (!s) return;
  const q = s.questions[s.currentIndex];
  const total = s.questions.length;
  const current = s.currentIndex + 1;

  document.getElementById("questionProgress").textContent = `Question ${current} of ${total}`;
  document.getElementById("progressPercent").textContent = `${Math.round((current / total) * 100)}%`;
  document.getElementById("progressFill").style.width = `${Math.round((current / total) * 100)}%`;
  document.getElementById("prevBtn").disabled = s.currentIndex === 0;

  const nextBtn = document.getElementById("nextBtn");
  if (s.currentIndex === total - 1) {
    nextBtn.textContent = "Submit Assessment";
    nextBtn.className = "btn btn-success";
  } else {
    nextBtn.textContent = "Next →";
    nextBtn.className = "btn btn-primary";
  }

  const optionsHtml = q.options.map((opt, i) => {
    const letters = ["A", "B", "C", "D"];
    const selected = s.answers[s.currentIndex] === i;
    return `
      <div class="answer-option ${selected ? 'selected' : ''}" onclick="selectAnswer(${i})">
        <input type="radio" name="answer" value="${i}" ${selected ? 'checked' : ''}>
        <label>${letters[i] || i + 1}. ${escapeHtml(opt)}</label>
      </div>
    `;
  }).join("");

  document.getElementById("questionCard").innerHTML = `
    <div class="question-number">Question ${current} of ${total}</div>
    <div class="question-text">${escapeHtml(q.question)}</div>
    <div class="answer-options">${optionsHtml}</div>
  `;
}

function selectAnswer(index) {
  const s = window.__assessment;
  if (!s) return;
  s.answers[s.currentIndex] = index;
  renderQuestion();
}

function nextOrSubmit() {
  const s = window.__assessment;
  if (!s) return;

  if (s.currentIndex < s.questions.length - 1) {
    s.currentIndex++;
    renderQuestion();
  } else {
    submitAssessment();
  }
}

function prevQuestion() {
  const s = window.__assessment;
  if (!s || s.currentIndex === 0) return;
  s.currentIndex--;
  renderQuestion();
}

function submitAssessment() {
  const s = window.__assessment;
  if (!s) return;

  const unanswered = s.answers.filter(a => a === null).length;
  if (unanswered > 0) {
    const confirmed = confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`);
    if (!confirmed) return;
  } else {
    const confirmed = confirm("Are you sure you want to submit your assessment?");
    if (!confirmed) return;
  }

  let correct = 0;
  s.questions.forEach((q, i) => {
    if (s.answers[i] === q.correct) correct++;
  });

  const percentage = Math.round((correct / s.questions.length) * 100);
  const passed = percentage >= PASS_SCORE;

  /* Save attempt */
  const profile = getProfile(s.email);
  profile.assessmentAttempts = profile.assessmentAttempts || [];
  profile.assessmentAttempts.push({
    levelId: s.levelId,
    date: new Date().toISOString(),
    score: correct,
    total: s.questions.length,
    percentage,
    passed
  });

  profile.assessmentScores = profile.assessmentScores || [];
  const existingScoreIndex = profile.assessmentScores.findIndex(x => x.levelId === s.levelId);
  const scoreEntry = { levelId: s.levelId, score: correct, total: s.questions.length, percentage, passed, date: new Date().toISOString() };
  if (existingScoreIndex >= 0) {
    if (percentage > profile.assessmentScores[existingScoreIndex].percentage) {
      profile.assessmentScores[existingScoreIndex] = scoreEntry;
    }
  } else {
    profile.assessmentScores.push(scoreEntry);
  }

  if (passed && !profile.completedLevels.includes(s.levelId)) {
    profile.completedLevels.push(s.levelId);
    const next = s.levelId + 1;
    if (next <= LEVELS_DATA.length) {
      profile.currentLevel = next;
      addNotification(s.email, `Level ${s.levelId} passed! Level ${next} is now unlocked. 🚀`, "unlock");
      addActivity(s.email, `Passed Level ${s.levelId} assessment — Level ${next} unlocked`, "assessment");
      showToast(`🎉 Level ${next} unlocked!`, "success", "🚀");
    } else {
      addActivity(s.email, `Passed the final Level ${s.levelId} assessment`, "assessment");
      showToast("🏆 Congratulations! You completed all levels!", "success", "🏆");
    }
  } else {
    addActivity(s.email, `${passed ? 'Passed' : 'Did not pass'} Level ${s.levelId} assessment (${percentage}%)`, "assessment");
  }

  saveProfile(s.email, profile);
  checkAchievements(s.email);

  window.location.href = `result.html?level=${s.levelId}`;
}
