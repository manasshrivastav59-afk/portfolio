# Premium AI-Inspired Full Stack Portfolio

A state-of-the-art, premium, and futuristic personal portfolio website for **Manas Shrivastav** (B.Tech 2nd Year Computer Science Student). Built using a high-performance MERN-like stack (React + Node + Express + MongoDB) and polished with advanced motion designs.

---

## 🚀 Quick Start

Follow these steps to set up and run the application locally.

### Prerequisites
- [Node.js](https://nodejs.org/) installed (v18+ recommended)
- [MongoDB](https://www.mongodb.com/) running locally (defaults to `mongodb://127.0.0.1:27017/portfolio`) or a MongoDB Atlas URI

### 1. Installation
In the root directory, run the installation script to download all dependencies for the root orchestrator, backend server, and React frontend:
```bash
npm run install-all
```

### 2. Configuration (Environment Variables)
An environment configuration has been generated for you at [backend/.env](file:///c:/Users/Yash%20Srivastava/Desktop/portfolio(manas%20shrivastav)/backend/.env).
Key variables:
- `PORT`: Server port (default `5000`)
- `MONGODB_URI`: Connection string (default `mongodb://127.0.0.1:27017/portfolio`)
- `JWT_SECRET`: Security salt (defaulted, update in production)
- `ADMIN_USER` & `ADMIN_PASS`: Initial admin login credentials (default `admin` / `admin123`)

### 3. Launch Development Environment
To start the backend server and Vite frontend concurrently in watch-mode, run:
```bash
npm run dev
```
The client website will open at: **`http://localhost:3000`**
The backend API server will run at: **`http://localhost:5000`**

---

## 🤖 Accessing the Admin Security Gateway
To manage projects, certificates, update your biography details, check incoming messages, or upload media files:
1. Open your browser and navigate to: **`http://localhost:3000/#admin`**
2. Input the default credentials:
   - **Username**: `admin`
   - **Password**: `admin123`
3. Once logged in, you can update your bio, upload a PDF resume, manage skill percentages, and create/update/delete projects.

---

## 🛠️ Tech Stack & Features

- **Frontend**: React (v18), Vite, Tailwind CSS, Framer Motion (animated reveals), Three.js (dynamic cursor particle backdrop), Lucide Icons.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB (Mongoose schemas for skills, messages, portfolio).
- **Authentication**: JsonWebTokens (JWT) with secure bcrypt password hashing.
- **Security**: Helmet HTTP response headers protection, CORS controls, Express Rate-Limit protection for API abuse prevention, input sanitization via express-validator.
- **Speech Synthesis**: HTML5 Web Speech Synthesis API vocal overview.
- **Responsive Layout**: Designed for mobile, tablet, and ultra-wide desktop panels with responsive layouts and dark/light modes.
