/* ============================================
   CYBER LEARNING PLATFORM - ACHIEVEMENTS PAGE LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("achievements");
  setupMobileSidebar();
  renderAchievements(user.email.toLowerCase());
});

function renderAchievements(email) {
  const container = document.getElementById("achievementsContent");
  const profile = getProfile(email);
  const earned = profile.achievements || [];

  let html = '<div class="achievement-grid">';
  ACHIEVEMENTS.forEach(ach => {
    const isEarned = earned.find(a => a.id === ach.id);
    html += `
      <div class="achievement-card ${isEarned ? 'unlocked' : 'locked'}">
        ${isEarned ? `<span class="unlock-date">Earned ${isEarned.unlockedDate}</span>` : ''}
        <div class="badge-icon">${ach.icon}</div>
        <h4>${escapeHtml(ach.name)}</h4>
        <p>${escapeHtml(ach.description)}</p>
        ${isEarned ? '<div class="mt-2"><span class="status-badge completed">✓ Earned</span></div>' : '<div class="mt-2"><span class="status-badge locked">Locked</span></div>'}
      </div>
    `;
  });
  html += '</div>';

  container.innerHTML = `
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));">
      <div class="stat-card">
        <div class="stat-icon purple">🏆</div>
        <div class="stat-info">
          <div class="stat-value">${earned.length} / ${ACHIEVEMENTS.length}</div>
          <div class="stat-label">Achievements Earned</div>
        </div>
      </div>
    </div>
    ${html}
  `;
}
