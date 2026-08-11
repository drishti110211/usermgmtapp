# User Management Application

A modern, high-density **People Directory & User Intelligence Workspace** built with React 19, TypeScript, Vite, Tailwind CSS v4, and React Router v7. Powered by the JSONPlaceholder API.

---

## 🚀 Live Demo

> **Live Application URL**: [https://usermgmtapp.vercel.app/](https://usermgmtapp.vercel.app/) *(Placeholder — Add your live deployed link here)*

---

## 🌟 Features

- 📁 **People Directory Workspace**: Editorial directory interface with live stats, activity indicators, and filter controls.
- ⚡ **Instant Client-Side Search**: Filter members instantly by Name, Username, Email, Phone, or Company without triggering redundant API calls.
- 👤 **Comprehensive User Profiles**: Detailed profile view displaying Personal Info, Location (with Map Lat/Lng coordinates), and Organization data.
- 🛠️ **Complete CRUD Operations**: Full capability to Fetch (GET), Create (POST), Edit (PUT), and Delete (DELETE) user records.
- 🔔 **Global Toast Notifications**: Non-blocking notification toasts for success and failure events across all actions.
- 🎨 **Responsive & Accessible**: 100% responsive layout (320px+ viewport support), ARIA attributes, focus states, and keyboard navigation (`Escape` modal dismiss, `/` search focus).
- 💀 **Skeleton Loaders & UX Feedback**: Content shimmer placeholders during API fetches instead of plain spinner icons.

---

## 🛠️ Tech Stack

- **Framework & Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vite.dev/)
- **Routing**: [React Router v7](https://reactrouter.com/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **API Data Provider**: [JSONPlaceholder API](https://jsonplaceholder.typicode.com/)
- **Linter**: [Oxlint](https://oxc.rs/docs/guide/usage/linter.html)

---

## 📥 Installation & Setup

### Prerequisites

Ensure you have **Node.js** (v18+ recommended) and **npm** installed.

### 1. Clone the repository
```bash
git clone https://github.com/drishti110211/usermgmtapp.git
cd usermgmtapp
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run Locally
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) to view the application in your browser.

---

## 📦 Build & Linting

### Build for Production
To compile TypeScript and build the production bundle:
```bash
npm run build
```

### Run Code Quality Linter
To run code analysis:
```bash
npm run lint
```

---

## 🌐 API Endpoints Used & JSONPlaceholder Simulation

| Operation | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Fetch All Users** | `GET` | `https://jsonplaceholder.typicode.com/users` | Fetches directory user entries |
| **Fetch Single User** | `GET` | `https://jsonplaceholder.typicode.com/users/:id` | Fetches profile details for ID |
| **Create User** | `POST` | `https://jsonplaceholder.typicode.com/users` | Registers a new user record |
| **Update User** | `PUT` | `https://jsonplaceholder.typicode.com/users/:id` | Updates user details |
| **Delete User** | `DELETE` | `https://jsonplaceholder.typicode.com/users/:id` | Removes user record |

> ⚠️ **Important API Persistence Note**:
> JSONPlaceholder is a mock REST API for testing and prototyping. It **simulates `POST`, `PUT`, and `DELETE` requests** by returning HTTP 200/201 success status codes and mock IDs (e.g. ID `#11` on POST), but **does not permanently mutate remote backend data**. The frontend state management handles real-time UI updates locally after simulated API calls succeed.

---

## 🚦 Documented Routes

- `/` — **Directory Home Dashboard**: Displays insight metrics, directory toolbar, search bar, list/grid view switcher, and member list.
- `/users/:id` — **User Profile Detail View**: Displays detailed sectioned profile cards.
- `/users/new` — **New User Registration**: Grouped form for creating a user with client-side validation.
- `/users/:id/edit` — **Edit Profile**: Pre-populated form for updating user details.
- `*` — **404 Page**: Handles invalid page routes.

---

## 📁 Project Structure

```text
src/
├── components/
│   ├── Button.tsx               # Reusable button with variants & loading states
│   ├── DeleteConfirmModal.tsx   # Modal confirmation with keyboard listener & ARIA rules
│   ├── DirectoryToolbar.tsx     # Search field, filter tabs, and view mode switcher
│   ├── EmptyState.tsx           # Custom empty state for search & directory
│   ├── ErrorMessage.tsx         # Error banner with retry trigger
│   ├── ErrorState.tsx           # Page-level API failure state
│   ├── Footer.tsx               # Footer component
│   ├── Header.tsx               # Header wrapper
│   ├── LoadingSpinner.tsx       # Spinner indicator
│   ├── Navbar.tsx               # Responsive navbar drawer & brand identity
│   ├── PageContainer.tsx        # Standardized page header layout
│   ├── SkeletonRow.tsx          # Shimmer skeleton loader during API fetch
│   ├── UserActions.tsx          # Contextual action dropdown menu
│   ├── UserAvatar.tsx           # Deterministic initials-based avatar
│   ├── UserCard.tsx             # Grid card for small viewports
│   ├── UserRow.tsx              # Rich directory row with clear hierarchy
│   ├── UserStats.tsx            # Insight strip displaying key directory metrics
│   └── UserForm.tsx             # Grouped application form with inline validation
├── context/
│   ├── ToastContext.tsx         # Toast notification provider
│   └── ToastContextInstance.ts # Context instance separation
├── hooks/
│   ├── useToast.ts              # Global hook for success/error notifications
│   └── useUsers.ts              # Hook for API state & search filtering
├── pages/
│   ├── NotFoundPage.tsx         # 404 route component
│   ├── UserCreatePage.tsx       # User creation page
│   ├── UserDetailPage.tsx       # Profile detail view page
│   ├── UserEditPage.tsx         # User edit page
│   └── UserListPage.tsx         # Directory home page
├── services/
│   ├── api.ts                   # Service exports
│   └── userService.ts           # Centralized API service layer
├── types/
│   ├── toast.ts                 # Toast data models
│   └── user.ts                  # User, Address, Company, and Geo types
├── utils/
│   └── formatters.ts            # Formatting utilities for web URLs and addresses
├── App.tsx                      # Main application router
├── index.css                    # Tailwind CSS & font imports
└── main.tsx                     # React entry point
```

---

## 🔒 Security & Privacy

This project contains **no private credentials, secrets, or hardcoded API keys**. All environment variables use `.env.example` placeholders.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
