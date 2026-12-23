# AAnnounceHub – Internal Announcement Management System

## 1. Project Overview

AAnnounceHub is a web-based Internal Announcement Management System developed using the MERN stack. It helps organizations and institutions manage announcements efficiently by providing separate functionalities for administrators and employees.

Administrators can create, edit, delete, publish, and hide announcements. Employees can log in and view announcements that are published and have not expired.

## 2. Technologies Used

**Frontend**
- React.js
- HTML5
- CSS3
- JavaScript
- Vite

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## 3. Main Features

### Administrator
- Secure admin login.
- Create new announcements.
- Edit existing announcements.
- Delete announcements.
- Publish or hide announcements.
- View and manage all announcements.
- View registered employees.

### Employee
- Employee registration and login.
- Secure authentication.
- View published announcements.
- View announcement descriptions and expiry dates.
- Automatically exclude hidden and expired announcements.

## 4. User Roles

| Role | Permissions |
|---|---|
| Admin | Manage announcements and view employees |
| Employee | View active published announcements |

## 5. Project Structure

```text
FSD-08-Internal-Announcement-Management-System/
│
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/varshine07dev/FSD-08-Internal-Announcement-Management-System.git
cd FSD-08-Internal-Announcement-Management-System
```

### Step 2: Configure the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend:

```bash
node server.js
```

Backend runs at:

`http://localhost:5000`

### Step 3: Configure the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in the terminal, usually:

`http://localhost:5173`

## 7. API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register an employee |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/profile` | Get logged-in user profile |
| GET | `/api/auth/admin-test` | Test admin access |
| GET | `/api/auth/employees` | Get employee list |

### Announcements

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/announcements` | Create announcement |
| GET | `/api/announcements` | Get published, non-expired announcements |
| GET | `/api/announcements/admin/all` | Get all announcements (admin) |
| PUT | `/api/announcements/:id` | Update announcement |
| DELETE | `/api/announcements/:id` | Delete announcement |

Protected endpoints require JWT authentication. Administrator-only operations require the Admin role.

## 8. Database

The application uses MongoDB Atlas with Mongoose for database connectivity and data management.

Main collections:
- **Users:** Stores user information and roles.
- **Announcements:** Stores announcement details, publication status, and expiry dates.

## 9. Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based authorization.
- Protected backend routes.
- Environment variables for sensitive configuration.
- Git ignores environment files and dependency folders.

## 10. Repository

GitHub: https://github.com/varshine07dev/FSD-08-Internal-Announcement-Management-System

## 11. Developed As

**T.I.M.E. Full Stack Development Assignment – 08**

**Project:** Internal Announcement Management System

**Project Name:** AAnnounceHub
