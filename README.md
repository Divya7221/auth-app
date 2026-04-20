# 🔐 Full-Stack Authentication System

## 📌 Project Overview

This project is a full-stack authentication system built using **React.js** and **Supabase**. It implements secure user authentication with **Email OTP verification**, **JWT-based sessions**, and **Role-Based Access Control (RBAC)** for Admin and User dashboards.

---

## 🚀 Features

### 🔑 Authentication

* User Signup with Name, Email, Password
* Email OTP Verification (via Supabase)
* Secure Login with JWT session handling

### 🔐 Security

* Protected Routes (only authenticated users can access dashboards)
* Email verification required before login
* Role-based access restrictions

### 👥 Role-Based Access Control (RBAC)

* **User Dashboard**

  * Displays user info (name, email, role)
  * Logout functionality

* **Admin Dashboard**

  * Restricted access (admin only)
  * View list of all users
  * Displays roles and user IDs

---

## 🛠️ Tech Stack

| Layer      | Technology            |
| ---------- | --------------------- |
| Frontend   | React.js (Hooks)      |
| Backend    | Supabase (PostgreSQL) |
| Auth       | Supabase Auth (JWT)   |
| Routing    | React Router          |
| State Mgmt | React Hooks           |

---

## 🗄️ Database Schema

### `profiles` Table

```sql
CREATE TABLE public.profiles (
  id uuid REFERENCES auth.users NOT NULL PRIMARY KEY,
  full_name text,
  role text DEFAULT 'user' CHECK (role IN ('user', 'admin'))
);
```

---

## 🔒 Row Level Security (RLS)

RLS is enabled on the `profiles` table with policies:

* Users can **read all profiles**
* Users can **insert only their own profile**

---

## ⚙️ Environment Variables

Create a `.env` file in your project root:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

---

## ▶️ Getting Started

### 1. Clone the repository

```
git clone <your-repo-link>
cd auth-app
```

### 2. Install dependencies

```
npm install
```

### 3. Run the app

```
npm run dev
```

---

## 🔄 Application Flow

### 📝 Signup

1. User enters name, email, password
2. Account created in Supabase
3. Verification email sent

### 📧 Email Verification

* User must verify email before login

### 🔓 Login

1. User logs in with credentials

2. System checks:

   * Email verified ✅
   * Role (admin/user)

3. Redirect:

   * Admin → `/admin-dashboard`
   * User → `/dashboard`

---

## 🔐 Protected Routes

* Unauthorized users cannot access dashboards
* Admin dashboard is restricted to admin role only

---

## 📊 Admin Panel

* Displays all users from `profiles` table
* Shows:

  * Full Name
  * Role
  * User ID

---

## 📁 Project Structure

```
src/
 ├── pages/
 │   ├── Signup.jsx
 │   ├── Login.jsx
 │   ├── Dashboard.jsx
 │   ├── AdminDashboard.jsx
 │
 ├── components/
 │   ├── ProtectedRoute.jsx
 │   ├── AdminRoute.jsx
 │
 ├── supabaseClient.js
 ├── App.jsx
```

---

## ⚠️ Notes

* Signup always assigns **role = "user"** for security
* Admin role is manually assigned via database
* Supabase Auth handles JWT and session management

---

## 📌 Future Improvements

* Add Tailwind CSS for better UI
* Add profile editing
* Add pagination in admin panel
* Add password reset functionality

---

## 👩‍💻 Author

**Divya Jagan**

---

## ✅ Submission Checklist

* ✔ Signup with OTP
* ✔ Login with JWT
* ✔ RBAC implemented
* ✔ Admin/User dashboards
* ✔ Protected routes
* ✔ Supabase integration

---

✨ This project demonstrates a secure and scalable authentication system using modern web technologies.

