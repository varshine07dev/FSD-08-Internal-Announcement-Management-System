# AAnnounceHub – Internal Announcement Management System

AAnnounceHub is a full-stack web application designed to simplify communication within an organization. It allows administrators to create, manage, publish, and hide announcements, while employees can view announcements that are published and have not expired.

## Live Demo

- **Frontend:** https://fsd-08-internal-announcement-manage.vercel.app/
- **Backend API:** https://fsd-08-internal-announcement-management.onrender.com
- **GitHub Repository:** https://github.com/varshine07dev/FSD-08-Internal-Announcement-Management-System

## Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- HTML
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

**Deployment**
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas
- Version Control: Git and GitHub

## Features

### Admin
- Secure admin login.
- Create new announcements.
- Edit existing announcements.
- Delete announcements.
- Publish and hide announcements.
- Set announcement expiry dates.
- View and manage all announcements.
- View registered employees.

### Employee
- Employee registration and login.
- Secure authentication.
- View published announcements.
- View only announcements that have not expired.
- Access the employee dashboard.

### Security
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control.
- Protected API routes for authorized users.

## Project Structure

```text
FSD-08-Internal-Announcement-Management-System/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   └── ...
│   ├── index.html
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/varshine07dev/FSD-08-Internal-Announcement-Management-System.git
```

```bash
cd FSD-08-Internal-Announcement-Management-System
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure your MongoDB connection string and JWT secret using the environment variable names expected by the backend code.

Start the backend:

```bash
npm start
```

The backend runs on port 5000 locally.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server will provide a local URL to access the frontend.

## API Endpoints

### Authentication – `/api/auth`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register an employee |
| POST | `/login` | Login |
| GET | `/profile` | Get user profile |
| GET | `/admin-test` | Test admin access |
| GET | `/employees` | Get employee list |

### Announcements – `/api/announcements`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/` | Create announcement |
| GET | `/` | Get employee announcements |
| GET | `/admin/all` | Get all announcements for admin |
| PUT | `/:id` | Update announcement |
| DELETE | `/:id` | Delete announcement |

## User Roles

**Admin:** Responsible for managing announcements and viewing employee information.

**Employee:** Can access the dashboard and view published, non-expired announcements.

## Database

MongoDB Atlas is used to store application data, including user accounts and announcements.

## Deployment

The application is deployed using:

- **Vercel** for the React frontend.
- **Render** for the Node.js and Express backend.
- **MongoDB Atlas** for cloud database storage.

The deployed frontend communicates with the backend through its production API URL.

## Author

Developed as part of the Full Stack Development (FSD) project.

**Project Name:** AAnnounceHub – Internal Announcement Management System
