# 🛡️ CyberLearn — Cybersecurity Student Learning & Assessment Platform

A complete, modern, responsive **Cybersecurity Student Learning & Assessment Platform** built with **pure HTML, CSS, and JavaScript**. This is a transformation of a cybersecurity content repository into an interactive, level-based student learning platform.

> **⚠️ Important:** This is a **frontend educational prototype**. There is **NO server, NO database, and NO real backend**. All data (accounts, progress, scores) is stored locally in your browser's **LocalStorage**.

---

## ✨ Features

- **Level-based learning system** — 5 structured levels, each with theory topics and assessments
- **Login / Registration** — simulated auth using LocalStorage
- **Student Dashboard** — shows where you are, what you've completed, and what to do next
- **Theory learning** — interactive topics with explanations, key concepts, examples, and summaries
- **Topic completion tracking** — mark topics complete and track theory progress
- **Assessments** — multiple choice, true/false, and scenario questions (10 per level)
- **Automatic level unlocking** — must complete theory and pass (70%) to unlock the next level
- **Progress tracking** — detailed progress page with bars and stats
- **Achievements / Badges** — unlock automatically as you learn
- **Recent activity timeline**
- **Searchable cybersecurity glossary**
- **Curated learning resources per level**
- **Profile management**
- **Toast notifications** for important events
- **Admin Portal** — separate admin dashboard for monitoring students, analytics, and content
- **Demo data seeding** — 15 realistic demo students auto-created for admin to explore
- **Fully responsive** — works on desktop, laptop, tablet, and mobile

---

## 🚀 How to Run

Since this is a pure frontend project, you can run it in **any of these ways** (no installation required):

### Option 1: Just open the file
Double-click `index.html` to open it directly in your browser.

### Option 2: Local web server (recommended)
Use any simple static server. For example, with Python:
```bash
cd cyber-learning-platform
python -m http.server 8000
```
Then open http://localhost:8000 in your browser.

Or with VS Code's **Live Server** extension: right-click `index.html` → "Open with Live Server".

---

## 🚀 Deploy to Vercel with GitHub Actions

The workflow at `.github/workflows/deploy.yml` deploys the static site to Vercel whenever you push to `main`. You can also start a deployment from the **Actions** tab with **Run workflow**.

1. Create a Vercel project for this repository.
2. In your GitHub repository, add these Actions repository secrets under **Settings → Secrets and variables → Actions**:
   - `VERCEL_TOKEN` — a Vercel access token
   - `VERCEL_ORG_ID` — your Vercel team/account ID
   - `VERCEL_PROJECT_ID` — the project's ID
3. Push a commit to `main`, or run the workflow manually.

This YAML file is a GitHub Actions deployment workflow; Vercel project configuration itself uses `vercel.json`, not YAML. This static site needs no build step.

---

## 🗺️ Student Journey

```
HOME → REGISTER → LOGIN → STUDENT DASHBOARD → VIEW CURRENT LEVEL
→ OPEN THEORY → STUDY TOPICS → MARK ALL TOPICS COMPLETE → ASSESSMENT UNLOCKED
→ TAKE ASSESSMENT → CALCULATE SCORE
    → PASS  → UNLOCK NEXT LEVEL → NEXT LEVEL
    → FAIL  → REVIEW THEORY → RETAKE
```

**Core cycle: LEARN → COMPLETE → ASSESS → PASS → UNLOCK → PROGRESS**

---

## 🔐 Admin Portal

A completely separate **Admin Portal** for monitoring and managing the learning platform.

### Admin Login
- **URL:** `admin-login.html` (separate from student login)
- **Email:** `admin@example.com`
- **Password:** `admin123`

### Admin Journey
```
ADMIN LOGIN → ADMIN DASHBOARD → VIEW STUDENTS → ANALYZE PROGRESS
→ CHECK ASSESSMENTS → REVIEW CONTENT → MANAGE SETTINGS
```

### Admin Features
| Feature | Description |
|---------|-------------|
| **Dashboard** | Total students, active students, average progress, assessments completed |
| **Student Management** | View all students, search, filter by level/status, sort by progress/login |
| **Student Detail** | Full profile with level progress, assessment history, achievements |
| **Analytics** | Progress distribution, average level progress, assessment performance |
| **Assessments** | All assessment records with scores, pass/fail status, attempt counts |
| **Content Preview** | Preview all levels, topics, and key concepts |
| **Settings** | Platform info, admin account details, data reset option |

### Admin Credentials & Demo Data
On first visit, the platform seeds:
- **1 Admin account** (`admin@example.com` / `admin123`)
- **15 Demo students** with realistic progress data at various levels

This gives the admin dashboard meaningful data to explore immediately.

### Admin Security Note
Admin access control is **client-side only** — role checks are performed in JavaScript. This is NOT production-grade security. Students cannot access admin pages through normal navigation, but this is not a security guarantee.

---

## 📚 Learning Path (5 Levels)

| Level | Title | Topics |
|-------|-------|--------|
| 1 | Cybersecurity Fundamentals | Introduction, CIA Triad, Threats & Vulnerabilities, Authentication, Basic Security Principles |
| 2 | Network Security | Introduction to Networks, IP Addresses, Ports & Protocols, Firewalls, VPN, Network Security Basics |
| 3 | Web Security | Web Security Fundamentals, Authentication Security, Common Web Vulnerabilities, Secure Coding Basics, OWASP Concepts |
| 4 | Cryptography | Introduction, Encryption, Hashing, Symmetric, Asymmetric, Digital Signatures |
| 5 | System & Cloud Security | OS Security, Device Security, Cloud Security, Access Control, Security Configuration |

**Each level contains:**
- Theory topics with structured content
- 10-question assessment (MCQ, True/False, Scenario-based)
- Passing score: **70%**
- On passing → next level unlocks

---

## 📂 File Structure

```
cyber-learning-platform/
│
├── index.html            # Home page
├── login.html            # Student login
├── register.html         # Student registration
├── about.html            # About platform
├── dashboard.html        # Student dashboard
├── levels.html           # Learning path (levels)
├── theory.html           # Theory topics & content
├── assessment.html       # Assessment interface
├── result.html           # Assessment result
├── progress.html         # Detailed progress
├── achievements.html     # Badges
├── resources.html        # Learning resources
├── glossary.html         # Searchable glossary
├── profile.html          # Student profile
│
├── admin-login.html      # Admin login (separate)
├── admin-dashboard.html  # Admin dashboard & stats
├── admin-students.html   # Student management & detail modal
├── admin-analytics.html  # Progress analytics & charts
├── admin-assessments.html# Assessment records
├── admin-content.html    # Content preview
├── admin-settings.html   # Platform settings
│
├── css/
│   ├── style.css         # Base & public page styles
│   ├── dashboard.css     # Dashboard & sidebar styles
│   ├── learning.css      # Theory, assessment, result styles
│   ├── admin.css         # Admin portal styles
│   └── responsive.css    # Responsive / media queries
│
├── js/
│   ├── storage.js        # LocalStorage CRUD + admin seeding
│   ├── auth.js           # Auth + role guards + shared utilities
│   ├── admin.js          # All admin page logic
│   ├── dashboard.js
│   ├── levels.js
│   ├── learning.js       # Theory / topic logic
│   ├── assessment.js     # Assessment logic + scoring
│   ├── result.js
│   ├── progress.js
│   ├── achievements.js
│   ├── resources.js
│   ├── glossary.js
│   └── profile.js
│
├── data/
│   ├── levels.js         # 5 levels + theory content
│   ├── questions.js      # 50 assessment questions
│   └── resources.js      # Resources + glossary terms
│
├── assets/
│   └── images/  icons/   # (optional placeholders)
│
└── README.md
```

---

## 🔐 Security Note (Prototype Limitations)

This is an **educational frontend prototype**, NOT a production application. Please be aware:

- **No server or database** — everything uses browser LocalStorage.
- **Authentication is simulated** — it is NOT production secure.
- **Admin role checks are client-side only** — not a real security boundary.
- **Passwords are NOT stored in plain text**; they are lightly hashed with a simple, purpose-built hash function **for demonstration only**. This is **not cryptographically secure** and should never be used for real credentials.
- **Do NOT store or use real, sensitive information** (real passwords, credit cards, personal data, etc.).
- Progress is stored **per browser** — clearing your browser data will reset accounts and progress.
- The cybersecurity content is **educational and defensive**; it does not and must not encourage misuse.

---

## ✅ Testing Checklist

### Student Side
1. New student registration ✔
2. Student login ✔
3. Dashboard displays correct student information ✔
4. Level 1 unlocked by default, others locked ✔
5. Read theory ✔
6. Topic completion updates progress ✔
7. Assessment locked before theory completion ✔
8. Assessment unlocks after theory completion ✔
9. Correct score calculated ✔
10. Passing unlocks next level ✔
11. Failing keeps next level locked ✔
12. Retake works ✔
13. Progress persists after refresh ✔
14. Logout works ✔
15. Login again restores progress ✔
16. Last login date updates ✔
17. Achievements unlock ✔
18. Responsive on mobile ✔
19. Locked levels blocked even by URL ✔

### Admin Side
20. Admin login works with admin@example.com / admin123 ✔
21. Student accounts rejected from admin login ✔
22. Demo students (15) seeded on first visit ✔
23. Admin dashboard shows dynamic statistics ✔
24. Level-wise student distribution is accurate ✔
25. Student management table loads with all students ✔
26. Search students by name/email ✔
27. Filter by level and status ✔
28. Sort by progress, level, and last login ✔
29. Student detail modal shows full profile ✔
30. Student assessment history visible ✔
31. Analytics page shows progress distribution ✔
32. Content preview shows all levels and topics ✔
33. Admin cannot access student portal (redirects) ✔
34. Student cannot access admin portal ✔
35. Admin logout works ✔

---

## 🧰 Optional Python

Python is **not required** to run or use this project. It is only used optionally as a local static server (see "How to Run"). No database and no backend.

---

## 🛠️ Built With

- HTML5
- CSS3
- Vanilla JavaScript
- Browser LocalStorage

No frameworks, no databases, no build tools.

---

© 2026 CyberLearn. Educational project.
