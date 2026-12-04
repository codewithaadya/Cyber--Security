/* ============================================
   CYBER LEARNING PLATFORM - PROFILE PAGE LOGIC
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  const user = requireAuth();
  if (!user) return;

  buildSidebar("profile");
  setupMobileSidebar();
  renderProfile(user);
});

function renderProfile(user) {
  const container = document.getElementById("profileContent");
  const email = user.email.toLowerCase();
  const profile = getProfile(email);
  const currentLevelId = profile.currentLevel || 1;
  const currentLevel = getLevelById(currentLevelId);
  const overall = getOverallProgress(email);
  const initial = user.name ? user.name.charAt(0).toUpperCase() : "S";

  container.innerHTML = `
    <div class="profile-header">
      <div class="profile-avatar-large">${initial}</div>
      <div>
        <h2>${escapeHtml(user.name)}</h2>
        <p>${escapeHtml(user.email)}</p>
      </div>
    </div>

    <div class="progress-page-grid">
      <div>
        <div class="dashboard-card">
          <h3>Profile Information</h3>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon">📅</div>
              <div>
                <div class="info-label">Date Joined</div>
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
            <div class="info-item">
              <div class="info-icon">🗺️</div>
              <div>
                <div class="info-label">Current Level</div>
                <div class="info-value">Level ${currentLevelId} — ${escapeHtml(currentLevel.title)}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon">📊</div>
              <div>
                <div class="info-label">Overall Progress</div>
                <div class="info-value">${overall}%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div>
        <div class="dashboard-card">
          <h3>Edit Profile</h3>
          <form id="profileForm">
            <div class="form-group">
              <label for="profileName">Full Name</label>
              <input type="text" id="profileName" class="form-control" value="${escapeHtml(user.name)}">
            </div>
            <div class="form-group">
              <label for="profileEmail">Email</label>
              <input type="email" id="profileEmail" class="form-control" value="${escapeHtml(user.email)}" disabled>
            </div>
            <div class="form-group" id="profileErrorGroup" style="display:none;">
              <div style="color:var(--danger); font-size:0.9rem; background:rgba(231,76,60,0.1); padding:0.8rem; border-radius:8px; border:1px solid rgba(231,76,60,0.3);" id="profileError"></div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Save Changes</button>
          </form>
        </div>
      </div>
    </div>
  `;

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("profileName").value.trim();
    document.getElementById("profileErrorGroup").style.display = "none";
    if (!newName) {
      document.getElementById("profileError").textContent = "Name cannot be empty.";
      document.getElementById("profileErrorGroup").style.display = "block";
      return;
    }
    user.name = newName;
    updateUser(user);
    addActivity(email, "Updated profile information", "profile");
    showToast("Profile updated successfully!", "success");
    renderProfile(user);
    buildSidebar("profile");
  });
}
