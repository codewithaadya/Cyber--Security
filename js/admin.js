/* ============================================
   CYBER LEARNING PLATFORM - ADMIN PORTAL LOGIC
   ============================================ */

/* ============ ADMIN SIDEBAR BUILDER ============ */

function buildAdminSidebar(active) {
  const sidebar = document.getElementById("adminSidebar");
  const topbar = document.getElementById("adminTopbar");
  if (!sidebar) return;

  const admin = getCurrentAdminUser();
  if (!admin) return;

  const menuItems = [
    { name: "Dashboard", icon: "📊", url: "admin-dashboard.html", key: "dashboard" },
    { name: "Students", icon: "👨‍🎓", url: "admin-students.html", key: "students" },
    { name: "Analytics", icon: "📈", url: "admin-analytics.html", key: "analytics" },
    { name: "Assessments", icon: "📝", url: "admin-assessments.html", key: "assessments" },
    { name: "Content", icon: "📚", url: "admin-content.html", key: "content" },
    { name: "Settings", icon: "⚙️", url: "admin-settings.html", key: "settings" }
  ];

  const menuHtml = menuItems.map(item => `
    <a href="${item.url}" class="${active === item.key ? 'active' : ''}">
      <span class="nav-icon">${item.icon}</span>
      <span>${item.name}</span>
    </a>
  `).join("");

  sidebar.innerHTML = `
    <div class="admin-sidebar-brand">
      <span class="shield">🛡️</span>
      <span>Cyber<span class="highlight">Learn</span></span>
    </div>
    <div class="admin-sidebar-section">Admin Portal</div>
    <nav class="admin-sidebar-nav">${menuHtml}</nav>
    <div class="admin-sidebar-footer">
      <div class="admin-label">🔐 ${escapeHtml(admin.name)}</div>
      <button class="admin-logout-btn" onclick="adminLogout()">Logout</button>
    </div>
  `;

  if (topbar) {
    topbar.innerHTML = `
      <h2 id="adminPageTitle">${active.charAt(0).toUpperCase() + active.slice(1)}</h2>
      <span class="admin-badge-sm">Admin Access</span>
    `;
  }
}

function setupAdminMobile() {
  const overlay = document.getElementById("adminOverlay");
  const toggle = document.getElementById("adminMobileToggle");
  const sidebar = document.getElementById("adminSidebar");

  if (toggle && sidebar) {
    toggle.onclick = () => {
      sidebar.classList.toggle("show");
      if (overlay) overlay.classList.toggle("show");
    };
  }
  if (overlay && sidebar) {
    overlay.onclick = () => {
      sidebar.classList.remove("show");
      overlay.classList.remove("show");
    };
  }
}

function updateAdminPageTitle(title) {
  const el = document.getElementById("adminPageTitle");
  if (el) el.textContent = title;
}

/* ============ ADMIN DASHBOARD ============ */

function renderAdminDashboard() {
  const main = document.getElementById("adminMain");
  if (!main) return;

  const stats = getAdminStats();
  const students = getAllStudentsData();
  const topStudents = students.filter(s => s.lastLogin).sort((a, b) => new Date(b.lastLogin) - new Date(a.lastLogin)).slice(0, 8);
  const maxLevelCount = Math.max(...Object.values(stats.levelDistribution), 1);

  /* Recent activity from all students */
  let allActivities = [];
  students.forEach(s => {
    (s.activityHistory || []).slice(0, 2).forEach(a => {
      allActivities.push({ student: s.name, ...a });
    });
  });
  allActivities.sort((a, b) => {
    const ta = a.time ? new Date(a.time).getTime() : 0;
    const tb = b.time ? new Date(b.time).getTime() : 0;
    return tb - ta;
  });
  allActivities = allActivities.slice(0, 10);

  /* Level distribution bars */
  let levelBars = "";
  for (let i = 1; i <= LEVELS_DATA.length; i++) {
    const count = stats.levelDistribution[i] || 0;
    const pct = Math.round((count / maxLevelCount) * 100);
    levelBars += `
      <div class="level-bar-row">
        <span class="level-bar-label">Level ${i}</span>
        <div class="level-bar-track">
          <div class="level-bar-fill" style="width:${pct}%"></div>
        </div>
        <span class="level-bar-count">${count} students</span>
      </div>
    `;
  }

  /* Activity list */
  const activityHtml = allActivities.map(a => `
    <div class="admin-activity-item">
      <span class="activity-name">${escapeHtml(a.student)}</span>
      <span class="activity-desc">${escapeHtml(a.description)}</span>
      <span class="activity-time">${escapeHtml(a.date)}</span>
    </div>
  `).join("") || '<div class="text-muted" style="padding:1rem;text-align:center;color:var(--text-muted);">No recent activity</div>';

  /* Recent students table */
  const recentRows = topStudents.map(s => {
    const isActive = s.lastLogin && (Date.now() - new Date(s.lastLogin).getTime()) < 7 * 86400000;
    return `
      <tr>
        <td><span class="student-name">${escapeHtml(s.name)}</span><br><span class="student-email">${escapeHtml(s.email)}</span></td>
        <td>Level ${s.currentLevel}</td>
        <td>
          <div class="admin-progress"><div class="bar"><div class="fill" style="width:${s.progress}%"></div></div><span class="pct">${s.progress}%</span></div>
        </td>
        <td>${s.lastLogin ? formatDate(new Date(s.lastLogin)) : 'Never'}</td>
        <td class="${isActive ? 'status-active' : 'status-inactive'}">${isActive ? 'Active' : 'Inactive'}</td>
      </tr>
    `;
  }).join("");

  main.innerHTML = `
    <div class="admin-welcome">
      <div class="subtitle">Cybersecurity Learning Platform</div>
      <h2>Welcome, Admin 👋</h2>
      <p>Student Progress Overview</p>
    </div>

    <div class="admin-stats-grid">
      <div class="admin-stat-card">
        <div class="admin-stat-icon blue">👨‍🎓</div>
        <div class="admin-stat-info">
          <div class="admin-stat-value">${stats.totalStudents}</div>
          <div class="admin-stat-label">Total Students</div>
        </div>
      </div>
      <div class="admin-stat-card">
        <div class="admin-stat-icon green">🟢</div>
        <div class="admin-stat-info">
          <div class="admin-stat-value">${stats.activeStudents}</div>
          <div class="admin-stat-label">Active Students</div>
        </div>
      </div>
      <div class="admin-stat-card">
        <div class="admin-stat-icon yellow">📊</div>
        <div class="admin-stat-info">
          <div class="admin-stat-value">${stats.avgProgress}%</div>
          <div class="admin-stat-label">Average Progress</div>
        </div>
      </div>
      <div class="admin-stat-card">
        <div class="admin-stat-icon red">📝</div>
        <div class="admin-stat-info">
          <div class="admin-stat-value">${stats.totalAssessments}</div>
          <div class="admin-stat-label">Assessments Completed</div>
        </div>
      </div>
    </div>

    <div class="admin-grid">
      <div class="admin-card">
        <h3>Students by Level</h3>
        <div class="level-bar-chart">${levelBars}</div>
      </div>
      <div class="admin-card">
        <h3>Recent Activity</h3>
        <div class="admin-activity-list">${activityHtml}</div>
      </div>
    </div>

    <div class="admin-card">
      <h3>Recent Students</h3>
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Student</th><th>Level</th><th>Progress</th><th>Last Login</th><th>Status</th></tr></thead>
          <tbody>${recentRows || '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">No students yet</td></tr>'}</tbody>
        </table>
      </div>
      <div style="text-align:right; margin-top:1rem;">
        <a href="admin-students.html" class="btn btn-outline btn-sm" style="color:#e74c3c; border-color:#e74c3c;">View All Students →</a>
      </div>
    </div>
  `;
}

/* ============ ADMIN STUDENTS ============ */

let adminStudentsData = [];
let adminStudentsSort = { key: "progress", dir: "desc" };

function renderAdminStudents() {
  const main = document.getElementById("adminMain");
  if (!main) return;
  updateAdminPageTitle("Student Management");

  adminStudentsData = getAllStudentsData();
  renderStudentTable(main);
}

function renderStudentTable(main) {
  const students = adminStudentsData;
  const searchVal = (document.getElementById("studentSearch")?.value || "").toLowerCase().trim();
  const levelFilter = document.getElementById("levelFilter")?.value || "";
  const statusFilter = document.getElementById("statusFilter") || "";
  const statusVal = statusFilter ? statusFilter.value : "";

  let filtered = students.filter(s => {
    if (searchVal && !s.name.toLowerCase().includes(searchVal) && !s.email.toLowerCase().includes(searchVal)) return false;
    if (levelFilter && String(s.currentLevel) !== levelFilter) return false;
    if (statusVal) {
      const isActive = s.lastLogin && (Date.now() - new Date(s.lastLogin).getTime()) < 7 * 86400000;
      if (statusVal === "active" && !isActive) return false;
      if (statusVal === "inactive" && isActive) return false;
    }
    return true;
  });

  const sort = adminStudentsSort;
  filtered.sort((a, b) => {
    let va = a[sort.key], vb = b[sort.key];
    if (sort.key === "lastLogin") {
      va = va ? new Date(va).getTime() : 0;
      vb = vb ? new Date(vb).getTime() : 0;
    }
    if (typeof va === "string") { va = va.toLowerCase(); vb = (vb || "").toLowerCase(); }
    if (sort.dir === "asc") return va > vb ? 1 : va < vb ? -1 : 0;
    return va < vb ? 1 : va > vb ? -1 : 0;
  });

  const sortArrow = (key, label) => {
    const arrow = sort.key === key ? (sort.dir === "asc" ? "↑" : "↓") : "↕";
    const cls = sort.key === key ? "sorted" : "";
    return `<th class="${cls}" onclick="sortStudents('${key}')">${label} <span class="sort-arrow">${arrow}</span></th>`;
  };

  const rows = filtered.map(s => {
    const isActive = s.lastLogin && (Date.now() - new Date(s.lastLogin).getTime()) < 7 * 86400000;
    return `
      <tr>
        <td><span class="student-name">${escapeHtml(s.name)}</span><br><span class="student-email">${escapeHtml(s.email)}</span></td>
        <td>Level ${s.currentLevel}</td>
        <td>
          <div class="admin-progress"><div class="bar"><div class="fill" style="width:${s.progress}%"></div></div><span class="pct">${s.progress}%</span></div>
        </td>
        <td>${s.completedLevels} / ${LEVELS_DATA.length}</td>
        <td>${s.lastLogin ? formatDate(new Date(s.lastLogin)) : 'Never'}</td>
        <td class="${isActive ? 'status-active' : 'status-inactive'}">${isActive ? 'Active' : 'Inactive'}</td>
        <td><button class="view-btn" onclick="showStudentDetail('${escapeHtml(s.email)}')">View</button></td>
      </tr>
    `;
  }).join("");

  main.innerHTML = `
    <div class="admin-filters">
      <div class="search-container">
        <span class="search-icon">🔍</span>
        <input type="text" id="studentSearch" class="search-input" placeholder="Search by name or email..." value="${escapeHtml(searchVal)}" oninput="renderStudentTable(document.getElementById('adminMain'))">
      </div>
      <select id="levelFilter" class="filter-select" onchange="renderStudentTable(document.getElementById('adminMain'))">
        <option value="">All Levels</option>
        ${[1,2,3,4,5].map(l => `<option value="${l}" ${levelFilter === String(l) ? 'selected' : ''}>Level ${l}</option>`).join("")}
      </select>
      <select id="statusFilter" class="filter-select" onchange="renderStudentTable(document.getElementById('adminMain'))">
        <option value="">All Status</option>
        <option value="active" ${statusVal === 'active' ? 'selected' : ''}>Active (7 days)</option>
        <option value="inactive" ${statusVal === 'inactive' ? 'selected' : ''}>Inactive</option>
      </select>
    </div>

    <div class="admin-card">
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr>
            ${sortArrow("name", "Student")}
            ${sortArrow("currentLevel", "Level")}
            ${sortArrow("progress", "Progress")}
            <th>Levels</th>
            ${sortArrow("lastLogin", "Last Login")}
            <th>Status</th>
            <th>Action</th>
          </tr></thead>
          <tbody>${rows || '<tr><td colspan="7" style="text-align:center;color:var(--text-muted);padding:2rem;">No students found</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

function sortStudents(key) {
  if (adminStudentsSort.key === key) {
    adminStudentsSort.dir = adminStudentsSort.dir === "asc" ? "desc" : "asc";
  } else {
    adminStudentsSort = { key, dir: "desc" };
  }
  renderStudentTable(document.getElementById("adminMain"));
}

function showStudentDetail(email) {
  const students = getAllStudentsData();
  const s = students.find(st => st.email === email);
  if (!s) return;

  const levelProgressHtml = LEVELS_DATA.map(l => {
    const profile = getProfile(s.email);
    const done = profile.completedLevels.includes(l.id);
    const isCurrent = profile.currentLevel === l.id;
    const pct = getLevelProgress(s.email, l.id);
    let status = "locked";
    if (done) status = "completed";
    else if (isCurrent) status = "current";
    return `
      <div class="admin-detail-item" style="margin-bottom:0.5rem; border-left:3px solid ${done ? '#2ecc71' : isCurrent ? '#00d4ff' : 'var(--border)'};">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.9rem;">${done ? '✓' : isCurrent ? '▶' : '🔒'} Level ${l.id} — ${escapeHtml(l.title)}</span>
          <span style="font-weight:600; color:${done ? '#2ecc71' : isCurrent ? '#00d4ff' : 'var(--text-muted)'};">${isCurrent || done ? pct + '%' : 'Locked'}</span>
        </div>
      </div>
    `;
  }).join("");

  const assessmentHtml = LEVELS_DATA.map(l => {
    const scores = s.assessmentScores.filter(a => a.levelId === l.id);
    const attempts = s.assessmentAttempts.filter(a => a.levelId === l.id);
    const best = scores.length > 0 ? scores.reduce((max, s) => s.percentage > max ? s.percentage : max, 0) : null;
    const passed = scores.some(s => s.passed);
    return `
      <div class="admin-detail-item" style="margin-bottom:0.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.9rem;">Level ${l.id} — ${escapeHtml(l.title)}</span>
          <span style="font-weight:600; color:${best !== null ? (passed ? '#2ecc71' : '#e74c3c') : 'var(--text-muted)'};">${best !== null ? best + '% ' + (passed ? '✓ Passed' : '✗ Failed') : 'Not Taken'}</span>
        </div>
        <div style="font-size:0.75rem; color:var(--text-muted); margin-top:0.2rem;">Attempts: ${attempts.length}</div>
      </div>
    `;
  }).join("");

  const avgScore = s.assessmentScores.length > 0
    ? Math.round(s.assessmentScores.reduce((sum, a) => sum + a.percentage, 0) / s.assessmentScores.length)
    : 0;

  const modal = document.getElementById("studentModal");
  const content = document.getElementById("studentModalContent");

  content.innerHTML = `
    <div class="admin-modal-header">
      <h2>Student Profile</h2>
      <button class="admin-modal-close" onclick="closeStudentModal()">✕</button>
    </div>

    <div class="admin-detail-grid">
      <div class="admin-detail-item"><div class="detail-label">Name</div><div class="detail-value">${escapeHtml(s.name)}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Email</div><div class="detail-value">${escapeHtml(s.email)}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Current Level</div><div class="detail-value">Level ${s.currentLevel}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Overall Progress</div><div class="detail-value">${s.progress}%</div></div>
      <div class="admin-detail-item"><div class="detail-label">Levels Completed</div><div class="detail-value">${s.completedLevels} / ${LEVELS_DATA.length}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Topics Completed</div><div class="detail-value">${s.completedTopics} / ${s.totalTopics}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Assessments Passed</div><div class="detail-value">${s.assessmentScores.filter(a => a.passed).length}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Avg. Assessment Score</div><div class="detail-value">${avgScore}%</div></div>
      <div class="admin-detail-item"><div class="detail-label">Date Joined</div><div class="detail-value">${s.dateJoined ? formatDate(new Date(s.dateJoined)) : 'Unknown'}</div></div>
      <div class="admin-detail-item"><div class="detail-label">Last Login</div><div class="detail-value">${s.lastLogin ? formatDate(new Date(s.lastLogin)) : 'Never'}</div></div>
    </div>

    <h3 style="margin-bottom:1rem;">Level Progress</h3>
    ${levelProgressHtml}

    <h3 style="margin: 1.5rem 0 1rem;">Assessment History</h3>
    ${assessmentHtml}
  `;

  modal.classList.add("show");
}

function closeStudentModal() {
  document.getElementById("studentModal").classList.remove("show");
}

/* ============ ADMIN ANALYTICS ============ */

function renderAdminAnalytics() {
  const main = document.getElementById("adminMain");
  if (!main) return;
  updateAdminPageTitle("Analytics");

  const students = getAllStudentsData();
  const stats = getAdminStats();

  /* Progress distribution */
  const beginner = students.filter(s => s.progress < 25).length;
  const intermediate = students.filter(s => s.progress >= 25 && s.progress < 75).length;
  const advanced = students.filter(s => s.progress >= 75).length;
  const maxProgressGroup = Math.max(beginner, intermediate, advanced, 1);

  /* Average level progress */
  let levelAvgRows = "";
  for (let i = 1; i <= LEVELS_DATA.length; i++) {
    const levelStudents = students.filter(s => {
      const profile = getProfile(s.email);
      return profile.currentLevel === i || profile.completedLevels.includes(i);
    });
    let avgPct = 0;
    if (levelStudents.length > 0) {
      avgPct = Math.round(levelStudents.reduce((sum, s) => sum + getLevelProgress(s.email, i), 0) / levelStudents.length);
    }
    const colors = ["#e74c3c", "#f39c12", "#3498db", "#9b59b6", "#2ecc71"];
    levelAvgRows += `
      <div class="admin-chart-row">
        <span class="admin-chart-label">Level ${i}</span>
        <div class="admin-chart-bar">
          <div class="admin-chart-fill" style="width:${avgPct}%; background:${colors[i-1]}"></div>
        </div>
        <span class="admin-chart-value">${avgPct}%</span>
      </div>
    `;
  }

  /* Assessment performance per level */
  let assessRows = "";
  for (let i = 1; i <= LEVELS_DATA.length; i++) {
    const levelScores = students.flatMap(s => s.assessmentScores.filter(a => a.levelId === i));
    const avg = levelScores.length > 0 ? Math.round(levelScores.reduce((sum, s) => sum + s.percentage, 0) / levelScores.length) : 0;
    const passRate = levelScores.length > 0 ? Math.round(levelScores.filter(s => s.passed).length / levelScores.length * 100) : 0;
    assessRows += `
      <div class="admin-detail-item" style="margin-bottom:0.5rem;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span style="font-size:0.9rem;">Level ${i}</span>
          <span style="font-size:0.85rem;">Avg: <strong style="color:#00d4ff">${avg}%</strong> · Pass: <strong style="color:#2ecc71">${passRate}%</strong></span>
        </div>
      </div>
    `;
  }

  main.innerHTML = `
    <div class="admin-welcome">
      <div class="subtitle">Student Analytics</div>
      <h2>Progress Analytics Overview</h2>
    </div>

    <div class="admin-grid">
      <div class="admin-card">
        <h3>Overall Student Progress</h3>
        <div class="level-bar-chart">
          <div class="level-bar-row">
            <span class="level-bar-label">Beginner</span>
            <div class="level-bar-track">
              <div class="level-bar-fill" style="width:${Math.round((beginner/maxProgressGroup)*100)}%; background:#e74c3c"></div>
            </div>
            <span class="level-bar-count">${beginner} students</span>
          </div>
          <div class="level-bar-row">
            <span class="level-bar-label">Intermediate</span>
            <div class="level-bar-track">
              <div class="level-bar-fill" style="width:${Math.round((intermediate/maxProgressGroup)*100)}%; background:#f39c12"></div>
            </div>
            <span class="level-bar-count">${intermediate} students</span>
          </div>
          <div class="level-bar-row">
            <span class="level-bar-label">Advanced</span>
            <div class="level-bar-track">
              <div class="level-bar-fill" style="width:${Math.round((advanced/maxProgressGroup)*100)}%; background:#2ecc71"></div>
            </div>
            <span class="level-bar-count">${advanced} students</span>
          </div>
        </div>
      </div>

      <div class="admin-card">
        <h3>Average Level Progress</h3>
        <div class="admin-chart">${levelAvgRows}</div>
      </div>
    </div>

    <div class="admin-grid stacked">
      <div class="admin-card">
        <h3>Assessment Performance by Level</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(250px,1fr)); gap:0.8rem;">
          ${assessRows}
        </div>
      </div>
    </div>

    <div class="admin-card">
      <h3>Level-wise Student Distribution</h3>
      <div class="level-bar-chart">
        ${LEVELS_DATA.map(l => {
          const count = stats.levelDistribution[l.id] || 0;
          const maxC = Math.max(...Object.values(stats.levelDistribution), 1);
          return `
            <div class="level-bar-row">
              <span class="level-bar-label">Level ${l.id} — ${escapeHtml(l.title)}</span>
              <div class="level-bar-track">
                <div class="level-bar-fill" style="width:${Math.round((count/maxC)*100)}%"></div>
              </div>
              <span class="level-bar-count">${count} students</span>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

/* ============ ADMIN ASSESSMENTS ============ */

function renderAdminAssessments() {
  const main = document.getElementById("adminMain");
  if (!main) return;
  updateAdminPageTitle("Assessments");

  const students = getAllStudentsData();

  let rows = "";
  students.forEach(s => {
    if (s.assessmentAttempts.length === 0) return;
    const lastAttempt = s.assessmentAttempts[s.assessmentAttempts.length - 1];
    const passed = s.assessmentScores.some(a => a.passed);
    rows += `
      <tr>
        <td><span class="student-name">${escapeHtml(s.name)}</span></td>
        <td>Level ${lastAttempt.levelId}</td>
        <td>
          <span class="admin-assessment-score ${passed ? 'passed' : 'failed'}">
            ${lastAttempt.score}/${lastAttempt.total} (${lastAttempt.percentage}%)
          </span>
        </td>
        <td>${lastAttempt.passed ? '<span style="color:#2ecc71;font-weight:600;">✓ Passed</span>' : '<span style="color:#e74c3c;font-weight:600;">✗ Failed</span>'}</td>
        <td>${s.assessmentAttempts.length}</td>
        <td>${lastAttempt.date ? formatDate(new Date(lastAttempt.date)) : 'Unknown'}</td>
      </tr>
    `;
  });

  /* Summary stats */
  const totalAttempts = students.reduce((sum, s) => sum + s.assessmentAttempts.length, 0);
  const totalPassed = students.reduce((sum, s) => sum + s.assessmentScores.filter(a => a.passed).length, 0);
  const studentsWithScores = students.filter(s => s.assessmentScores.length > 0);
  const avgScoreRounded = studentsWithScores.length > 0
    ? Math.round(
        studentsWithScores.reduce((sum, s) => {
          const levelAvg = s.assessmentScores.reduce((a, b) => a + b.percentage, 0) / s.assessmentScores.length;
          return sum + levelAvg;
        }, 0) / studentsWithScores.length
      )
    : 0;

  main.innerHTML = `
    <div class="admin-stats-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); margin-bottom:2rem;">
      <div class="admin-stat-card"><div class="admin-stat-icon yellow">📝</div><div class="admin-stat-info"><div class="admin-stat-value">${totalAttempts}</div><div class="admin-stat-label">Total Attempts</div></div></div>
      <div class="admin-stat-card"><div class="admin-stat-icon green">✅</div><div class="admin-stat-info"><div class="admin-stat-value">${totalPassed}</div><div class="admin-stat-label">Total Passed</div></div></div>
      <div class="admin-stat-card"><div class="admin-stat-icon blue">📊</div><div class="admin-stat-info"><div class="admin-stat-value">${avgScoreRounded}%</div><div class="admin-stat-label">Avg Score</div></div></div>
    </div>

    <div class="admin-card">
      <h3>Assessment Records</h3>
      <div class="admin-table-container">
        <table class="admin-table">
          <thead><tr><th>Student</th><th>Level</th><th>Score</th><th>Status</th><th>Attempts</th><th>Date</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="6" style="text-align:center;color:var(--text-muted);">No assessment data yet</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  `;
}

/* ============ ADMIN CONTENT ============ */

function renderAdminContent() {
  const main = document.getElementById("adminMain");
  if (!main) return;
  updateAdminPageTitle("Content Management");

  let levelsHtml = LEVELS_DATA.map(level => {
    const topicItems = (level.topics || []).map(t => `
      <div class="content-preview-item">
        <h4>${escapeHtml(t.title)}</h4>
        <p>${escapeHtml((t.content.intro || "").substring(0, 120))}...</p>
        <div style="margin-top:0.5rem;">
          ${(t.content.keyConcepts || []).slice(0, 3).map(kc => `<span class="content-tag">${escapeHtml(kc.term)}</span>`).join("")}
        </div>
      </div>
    `).join("");
    return `
      <div class="admin-card">
        <h3>${level.icon} Level ${level.id} — ${escapeHtml(level.title)}</h3>
        <p style="color:var(--text-muted); margin-bottom:1rem; font-size:0.9rem;">${escapeHtml(level.description)} · ${(level.topics || []).length} topics</p>
        ${topicItems}
      </div>
    `;
  }).join("");

  main.innerHTML = `
    <div class="admin-welcome">
      <div class="subtitle">Content Management</div>
      <h2>Learning Content Preview</h2>
      <p>Preview all levels and topics in the platform. Content is stored in JavaScript data files.</p>
    </div>
    ${levelsHtml}
  `;
}

/* ============ ADMIN SETTINGS ============ */

function renderAdminSettings() {
  const main = document.getElementById("adminMain");
  if (!main) return;
  updateAdminPageTitle("Settings");

  const admin = getCurrentAdminUser();
  const users = getUsers();
  const studentCount = Object.values(users).filter(u => u.role !== "admin").length;

  main.innerHTML = `
    <div class="admin-welcome">
      <div class="subtitle">Admin Settings</div>
      <h2>Platform Settings</h2>
    </div>

    <div class="admin-grid">
      <div class="admin-card">
        <h3>Admin Account</h3>
        <div class="admin-detail-grid" style="grid-template-columns:1fr;">
          <div class="admin-detail-item"><div class="detail-label">Name</div><div class="detail-value">${escapeHtml(admin.name)}</div></div>
          <div class="admin-detail-item"><div class="detail-label">Email</div><div class="detail-value">${escapeHtml(admin.email)}</div></div>
          <div class="admin-detail-item"><div class="detail-label">Role</div><div class="detail-value" style="color:#e74c3c;">Administrator</div></div>
        </div>
      </div>
      <div class="admin-card">
        <h3>Platform Info</h3>
        <div class="admin-detail-grid" style="grid-template-columns:1fr;">
          <div class="admin-detail-item"><div class="detail-label">Total Levels</div><div class="detail-value">${LEVELS_DATA.length}</div></div>
          <div class="admin-detail-item"><div class="detail-label">Total Topics</div><div class="detail-value">${LEVELS_DATA.reduce((sum, l) => sum + (l.topics || []).length, 0)}</div></div>
          <div class="admin-detail-item"><div class="detail-label">Total Students</div><div class="detail-value">${studentCount}</div></div>
          <div class="admin-detail-item"><div class="detail-label">Questions</div><div class="detail-value">${QUESTIONS_DATA.levels.reduce((sum, l) => sum + (l.questions || []).length, 0)}</div></div>
          <div class="admin-detail-item"><div class="detail-label">Glossary Terms</div><div class="detail-value">${typeof GLOSSARY_DATA !== "undefined" ? GLOSSARY_DATA.length : "N/A"}</div></div>
        </div>
      </div>
    </div>

    <div class="admin-card" style="border-left:3px solid #e74c3c;">
      <h3>Data Management</h3>
      <p style="color:var(--text-muted); margin-bottom:1rem; font-size:0.9rem;">
        All platform data is stored in the browser's LocalStorage. There is no external database. Clearing browser data will reset all accounts and progress.
      </p>
      <button class="btn btn-danger" onclick="resetAllData()">Reset All Demo Data</button>
      <p style="font-size:0.8rem; color:var(--text-muted); margin-top:0.5rem;">This will clear all LocalStorage data and reload the page. Demo students will be re-seeded on next visit.</p>
    </div>

    <div class="admin-card" style="border-left:3px solid var(--accent);">
      <h3>Security Reminder</h3>
      <p style="color:var(--text-muted); font-size:0.9rem; line-height:1.7;">
        This is an <strong>educational frontend prototype</strong>. There is no server, no database, and no real backend security.
        The admin role check is performed client-side only — it is <strong>NOT production-grade security</strong>.
        Do not store real sensitive information. Progress and accounts are stored in LocalStorage only.
      </p>
    </div>
  `;
}

function resetAllData() {
  if (confirm("Are you sure you want to reset ALL data? This will clear all LocalStorage data.")) {
    localStorage.clear();
    alert("All data has been cleared. The page will now reload.");
    window.location.reload();
  }
}

/* ============ MODAL CLOSE ON OUTSIDE CLICK ============ */

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("admin-modal-overlay")) {
    e.target.classList.remove("show");
  }
});
