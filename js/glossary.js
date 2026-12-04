/* ============================================
   CYBER LEARNING PLATFORM - GLOSSARY PAGE LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("glossary");
  setupMobileSidebar();
  renderGlossary("");
});

function renderGlossary(query) {
  const list = document.getElementById("glossaryList");
  const noResults = document.getElementById("noResults");
  const q = query.toLowerCase().trim();

  const filtered = GLOSSARY_DATA.filter(term =>
    !q || term.term.toLowerCase().includes(q) || term.definition.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    list.innerHTML = "";
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";
  list.innerHTML = filtered.map(term => `
    <div class="glossary-term-item">
      <h3>${escapeHtml(term.term)}</h3>
      <p>${escapeHtml(term.definition)}</p>
    </div>
  `).join("");
}

function filterGlossary() {
  const query = document.getElementById("glossarySearch").value;
  renderGlossary(query);
}
