# Discovering Wellness - Backend Documentation

## 1. Technology Stack
This backend is built using a robust, type-safe, and scalable stack:
- **Runtime**: [Node.js](https://nodejs.org/) (JavaScript runtime)
- **Framework**: [Express.js](https://expressjs.com/) (Minimalist web framework)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Static typing for reliability)
- **Database & Auth**: [Supabase](https://supabase.com/) (PostgreSQL + Auth + Realtime)
- **Security**: JWT (JSON Web Tokens) for stateless authentication.

---

## 2. Project Structure
The backend is organized for clarity and separation of concerns:

```
backend/
├── src/
│   ├── config/             # Configuration files
│   ├── middleware/         # Request interceptors (Auth, Logging)
│   │   └── auth.ts         # JWT Verification & Role Checking
│   ├── routes/             # API Route Definitions
│   │   ├── members.ts      # Student/Member endpoints
│   │   ├── tutor.ts        # Tutor endpoints
│   │   ├── admin.ts        # Admin endpoints
│   │   └── passkeys.ts     # Class Passkey logic
│   ├── app.ts              # Express App setup (Middleware, Routes)
│   ├── server.ts           # Server entry point (Port listener)
│   └── supabaseClient.ts   # Supabase Admin Client (Service Role)
├── schema.sql              # Database Schema & Triggers
└── .env                    # Environment Variables (Secrets)
```

---

## 3. Authentication & Security Logic
We use a **Hybrid Authentication Flow**:
1.  **Frontend**: Users log in via Supabase Auth (Google/Email). They receive a **JWT (Access Token)**.
2.  **Request**: Frontend sends this token in the `Authorization: Bearer <token>` header to the backend.
3.  **Backend Verification** (`src/middleware/auth.ts`):
    *   The backend intercepts every request.
    *   It verifies the JWT using the `SUPABASE_JWT_SECRET`.
    *   *Robustness*: It handles both **Raw String** and **Base64 Encoded** secrets (common Supabase configuration).
    *   It extracts the `user_id` and fetches the user's **Role** (`student`, `tutor`, `admin`) from the `public.profiles` table.
4.  **Role-Based Access Control (RBAC)**:
    *   Routes are protected using `requireRole(...)`.
    *   Example: Only `admin` can access `/admin/*` routes.

---

## 4. Database Schema & Logic
The database is **PostgreSQL** (hosted on Supabase).

### Key Tables
*   **`auth.users`**: Managed by Supabase. Stores email, password hashes, and UUIDs.
*   **`public.profiles`**: Extends `auth.users`. Stores `full_name` and `role`.
    *   *Link*: `profiles.id` matches `auth.users.id`.
*   **`public.members`**: Stores detailed yoga profile (health info, goals, etc.).
    *   *Link*: `members.owner_id` references `profiles.id`.
*   **`public.classes`**: Scheduled yoga classes.
*   **`public.class_passkeys`**: 4-digit codes for joining classes.
*   **`public.attendance`**: Tracks who attended which class.

### Critical Trigger: `handle_new_user`
To ensure every user has a profile, we use a **Database Trigger**:
*   **Event**: When a new user is inserted into `auth.users` (Signup).
*   **Action**: Automatically inserts a row into `public.profiles` with default role `student`.
*   *Why?* This prevents "Profile not found" errors and ensures data consistency.

---

## 5. API Flow & Key Routes

### A. Onboarding Flow (`/members`)
1.  **User Signs Up**: Trigger creates `profile`.
2.  **User Logs In**: Frontend gets JWT.
3.  **User Submits Form**: POST request to `/members`.
4.  **Backend Action**:
    *   Verifies Token.
    *   Inserts data into `public.members` linked to `req.user.id`.
    *   Returns success.

### B. Tutor Dashboard (`/tutor`)
*   **GET /tutor/classes**: Fetches classes assigned to the logged-in tutor.
*   **POST /tutor/passkeys**: Generates a unique code for a class.

### C. Admin Dashboard (`/admin`)
*   **GET /admin/stats**: Aggregates total students, active subscriptions, and revenue.
*   **PUT /admin/users/:id/role**: Promotes a user to `tutor` or `admin`.

---

## 6. How to Run
1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Environment Variables** (`.env`):
    ```env
    PORT=5000
    SUPABASE_URL=your_supabase_url
    SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
    SUPABASE_JWT_SECRET=your_jwt_secret
    ```
3.  **Start Server**:
    ```bash
    npm run dev
    ```
