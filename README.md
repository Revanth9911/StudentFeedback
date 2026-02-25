# 🎓 EduFeedback System
### FSAD-PS33 — Student Feedback & Evaluation Platform

> **Live Demo:** _[Add your Netlify/Vercel URL here after deployment]_  
> **Tech Stack:** React 19 · Vite 7 · React Router v7 · Recharts · CSS Variables

---

## 📋 Project Requirements (Finalized)

### Problem Statement
Build a web application to collect and analyze student feedback on courses, instructors, and institutional services — providing actionable insights to improve the educational experience.

### Functional Requirements

#### Admin / Teacher / Institution
| # | Requirement | Status |
|---|---|---|
| FR-A1 | Create customizable feedback forms (course / instructor / institution type) | ✅ |
| FR-A2 | 3-step form wizard: details → questions (rating + text) → review & publish | ✅ |
| FR-A3 | Manage forms: view, activate/deactivate, delete with confirmation | ✅ |
| FR-A4 | Rich analytics per form: Radar, Bar, Line charts | ✅ |
| FR-A5 | Rating distribution (1–5 star breakdown per question) | ✅ |
| FR-A6 | View all student text comments | ✅ |
| FR-A7 | Monitor courses and instructor details | ✅ |
| FR-A8 | Role-based access — admin cannot access student routes | ✅ |

#### Student
| # | Requirement | Status |
|---|---|---|
| FR-S1 | Dashboard with pending/completed form stats | ✅ |
| FR-S2 | Browse all forms by status (pending, completed, closed) | ✅ |
| FR-S3 | Fill out forms with interactive star ratings and text answers | ✅ |
| FR-S4 | Real-time progress bar and per-question validation | ✅ |
| FR-S5 | Duplicate submission prevented | ✅ |
| FR-S6 | View aggregated anonymized results with charts | ✅ |
| FR-S7 | Role-based access — student cannot access admin routes | ✅ |

### Non-Functional Requirements
- Responsive UI (desktop-first, mobile-friendly layout)
- Data persistence via localStorage (prototype — no backend required)
- Accessible colour-coded design system with CSS custom properties
- Code-split bundles for fast load time

---

## 🖥️ All UI Screens

| Screen | Path | Role |
|---|---|---|
| Login | `/login` | Public |
| Admin Dashboard | `/admin/dashboard` | Admin |
| Create Feedback Form | `/admin/create-form` | Admin |
| Manage Forms | `/admin/forms` | Admin |
| Analytics & Insights | `/admin/analytics` | Admin |
| Courses & Instructors | `/admin/courses` | Admin |
| Student Dashboard | `/student/dashboard` | Student |
| Feedback Forms List | `/student/forms` | Student |
| Fill Feedback Form | `/student/feedback/:id` | Student |
| View Aggregated Results | `/student/results` | Student |

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🔑 Demo Credentials

| Role | Email | Password |
|---|---|---|
| **Admin / Teacher** | `admin@edu.com` | `admin123` |
| **Student 1 — Riya** | `riya@student.com` | `student123` |
| **Student 2 — Arjun** | `arjun@student.com` | `student123` |
| **Student 3 — Priya** | `priya@student.com` | `student123` |

---

## 📁 Folder Structure

```
src/
├── context/
│   ├── AuthContext.jsx        # Auth state: login / logout
│   └── FeedbackContext.jsx    # Forms, responses, analytics helpers
├── data/
│   └── initialData.js         # Seed data (users, courses, instructors, forms, responses)
├── components/common/
│   ├── Sidebar.jsx            # Role-aware navigation sidebar
│   ├── StarRating.jsx         # Reusable interactive/readonly star component
│   └── ProtectedRoute.jsx     # Role-based route guard
├── pages/
│   ├── Login.jsx
│   ├── admin/
│   │   ├── AdminLayout.jsx
│   │   ├── AdminHome.jsx
│   │   ├── CreateForm.jsx
│   │   ├── ManageForms.jsx
│   │   ├── FeedbackAnalysis.jsx
│   │   └── AdminCourses.jsx
│   └── student/
│       ├── StudentLayout.jsx
│       ├── StudentHome.jsx
│       ├── StudentForms.jsx
│       ├── FeedbackFormPage.jsx
│       └── ViewResults.jsx
└── index.css                  # Full design system (CSS variables, layout, components)
```

---

## 🌿 Git Branching Strategy

```
main          ← production-ready / deployed code
develop       ← integration branch
├── feature/auth-login
├── feature/admin-dashboard
├── feature/form-builder
├── feature/analytics-charts
└── feature/student-portal
```

---

## 👥 Team Members

| Name | Role | GitHub | Contributions |
|---|---|---|---|
| Member 1 | Frontend Lead | @username | Auth system, Admin Dashboard, Form Builder |
| Member 2 | UI/UX + Charts | @username | Design system, Analytics, Student Portal |
| Member 3 | QA + DevOps | @username | Testing, Deployment, Git management |

> _Update with actual team member names and GitHub usernames_

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| react | 19.x | Core UI library |
| react-dom | 19.x | DOM rendering |
| react-router-dom | 7.x | Client-side routing (SPA) |
| recharts | 2.x | Data visualization charts |
| vite | 7.x | Build tool & dev server |

---

## 📄 License
Academic project — FSAD Course, Spring 2026.
