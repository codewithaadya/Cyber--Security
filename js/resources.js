/* ============================================
   CYBER LEARNING PLATFORM - RESOURCES PAGE LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("resources");
  setupMobileSidebar();
  renderResources();
});

function renderResources() {
  const container = document.getElementById("resourcesContent");
  let html = "";

  LEVELS_DATA.forEach(level => {
    const levelResources = RESOURCES_DATA[level.id] || [];
    const resourceCards = levelResources.map(r => `
      <div class="resource-card">
        <span class="resource-type">${r.type}</span>
        <h3>${escapeHtml(r.title)}</h3>
        <p>${escapeHtml(r.description)}</p>
        <a href="${r.url === '#' ? '#' : r.url}" class="resource-link" ${r.url === '#' ? 'onclick="showToast(\'External link placeholder\', \'info\'); return false;"' : 'target="_blank" rel="noopener"'}>${r.url === '#' ? 'Quick Notes →' : 'Open Resource →'}</a>
      </div>
    `).join("");

    html += `
      <div class="dashboard-card" style="margin-bottom:2rem;">
        <h3 style="font-size:1.3rem;">${level.icon} Level ${level.id} — ${escapeHtml(level.title)}</h3>
        <div class="resources-grid" style="margin-top:1rem;">
          ${resourceCards}
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}
