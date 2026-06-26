# Premium Full-Stack Personal Portfolio Website

A modern, high-fidelity personal portfolio website designed to showcase projects, skills, and professional experience. Built with a React.js frontend, Node.js/Express.js backend, and Prisma ORM.

## Key Features

- **Modern Glassmorphism Design**: Sleek dark theme withOutfit and Fira Code fonts, tailored color gradients, and floating background cards.
- **Dynamic Elements**: Mount-triggered skill progress bar animations and smooth transitions.
- **Interactive Developer CLI Terminal**: A functional command-line console in the contact section that parses commands like `help`, `about`, `skills`, `projects`, and runs an interactive, step-by-step contact form wizard.
- **Standard GUI Form**: Toggleable sleek form in the contact section for traditional users.
- **Full CRUD Admin Portal**: A secure admin panel (`/admin` state via navbar) with JWT authentication. Allows adding, editing, and deleting projects/skills directly from the UI, and viewing/deleting submitted messages.
- **SQLite & PostgreSQL Support**: Runs on SQLite out of the box (zero-config local run), but can switch to PostgreSQL or MySQL in 1 minute by editing environment variables.

---

## Tech Stack

- **Frontend**: React.js, Vite, Vanilla CSS
- **Backend**: Node.js, Express.js
- **Database**: Prisma ORM, SQLite (local development) / PostgreSQL (production-ready)
- **Security**: JWT Authentication, bcryptjs password hashing

---

## Local Development Setup

Follow these steps to run the application locally:

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (v9.0.0 or higher)

### 2. Installation
Clone the repository and run the installation script at the root directory:
```bash
npm run install:all
```
This will install all root, backend, and frontend packages.

### 3. Database Initialization
Initialize and seed the SQLite database with template projects, skills, and admin accounts:
```bash
cd backend
npm run db:setup
```
*Note: Make sure to return to the root folder after database setup!*
```bash
cd ..
```

### 4. Running the App
Start both the React frontend dev server and Express backend concurrently:
```bash
npm run dev
```
- **Frontend** will be running at: `http://localhost:5173`
- **Backend API** will be running at: `http://localhost:5000/api`

---

## Administrative Credentials

Access the **Admin Panel** by clicking the button in the upper-right corner of the Navigation Bar:
- **Username**: `admin`
- **Password**: `admin123`

Once logged in, you can add projects, view contact form submissions, and update your skills.

---

## Switching to PostgreSQL / MySQL

To transition from SQLite to a PostgreSQL or MySQL database (e.g. Supabase, Neon, or local database):

1. Open `backend/prisma/schema.prisma` and edit the `datasource` provider:
   ```prisma
   datasource db {
     provider = "postgresql" // or "mysql"
     url      = env("DATABASE_URL")
   }
   ```
2. Open `backend/.env` and update the `DATABASE_URL` to point to your new database instance:
   ```env
   # PostgreSQL Example (Neon/Supabase)
   DATABASE_URL="postgresql://user:password@ep-cool-river-12345.us-east-2.aws.neon.tech/neondb?sslmode=require"
   ```
3. Run the migrations to initialize the tables on your SQL server:
   ```bash
   cd backend
   npx prisma migrate dev --name init-postgres
   npm run db:seed
   ```

---

## Deployment Guide

### Frontend (Deploying to Vercel or Netlify)
You can deploy the React frontend separately as a static SPA:
1. In the `frontend` folder, update the `API_BASE_URL` in `src/pages/PortfolioMain.jsx` and `src/pages/AdminDashboard.jsx` to point to your deployed backend URL.
2. Build the frontend:
   ```bash
   npm run build:frontend
   ```
3. Deploy the resulting `frontend/dist` folder to **Vercel** or **Netlify**.

### Backend (Deploying to Heroku, Render, or Railway)
The backend is prepared to serve the compiled frontend automatically in production!
1. Set the environment variable `NODE_ENV` to `production` in your cloud host.
2. Run `npm run build:frontend` to compile the frontend before deployment.
3. Deploy the entire monorepo. The backend `server.js` will serve `frontend/dist` statically on the root URL `/`, and the Express routes will remain accessible under `/api`.
