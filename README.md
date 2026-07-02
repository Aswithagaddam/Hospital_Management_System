# Hospital Management System 🏥

A comprehensive, modern full-stack application for managing hospital operations, patient records, doctor schedules, and appointment bookings.

## 🚀 Project Overview

This application consists of two main components:
1. **Frontend**: A responsive, interactive web application built with **React** (v19) and styled with clean, vanilla CSS.
2. **Backend**: A robust RESTful API built with **Node.js**, **Express**, and **MongoDB** (via Mongoose) to manage authentication, schedules, and data persistence securely.

---

## 🛠️ Tech Stack

### Frontend
* **Core**: React 19, JavaScript
* **Routing**: React Router DOM (v7)
* **API Client**: Axios
* **UI Utilities**: React Icons, React Toastify (for notifications)
* **Styling**: Modern, responsive Vanilla CSS

### Backend
* **Runtime & Framework**: Node.js, Express
* **Database**: MongoDB with Mongoose ODM
* **Security & Auth**: JSON Web Tokens (JWT), BcryptJS (for password hashing)
* **Utilities**: CORS, Dotenv, Nodemon (for development auto-restart)

---

## ✨ Features

* **Secure Authentication**: Register and login functionalities with role-based access for Admins, Doctors, and Patients.
* **Appointment Management**: Patients can book, reschedule, or cancel appointments, and doctors can manage their bookings.
* **Doctor & Department Directory**: Overview of hospital departments and active doctor listings.
* **Interactive Dashboards**: Tailored views presenting stats, upcoming schedules, and recent activities.
* **Patient Records**: Secure access to patient details, history, and records.

---

## 📁 Project Structure

```
hospital-management/
├── hospital management system/
│   ├── backend/
│   │   ├── config/          # DB connection configuration
│   │   ├── middleware/      # Auth & role verification middleware
│   │   ├── models/          # Mongoose schemas (User, Patient, Doctor, Appointment)
│   │   ├── routes/          # Express route endpoints (auth, patients, appointments, etc.)
│   │   ├── server.js        # Main entry point of the server
│   │   └── package.json
│   └── frontend/
│       ├── public/          # Static assets
│       ├── src/             # React application source code
│       │   ├── components/  # Reusable UI components
│       │   ├── pages/       # Application views/screens
│       │   ├── App.js       # Main application layout & routes
│       │   └── index.js     # React entry file
│       └── package.json
└── README.md                # Project documentation
```

---

## ⚙️ Getting Started

### Prerequisites
* **Node.js** (v16+)
* **MongoDB** (Local instance or MongoDB Atlas URI)

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd "hospital management system/backend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the backend root directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd "hospital management system/frontend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
   The application will run locally on `http://localhost:3000`.