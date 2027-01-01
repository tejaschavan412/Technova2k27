# Technova 2k27

Technova 2k27 is a comprehensive event registration and management platform built for the Technova 2k27 tech festival. The platform features a user-facing event registration flow, a secure super-admin dashboard for managing registrations and features, and an automated email service for participant communication.

## Table of Contents
- [Project Architecture](#project-architecture)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
  - [Frontend](#frontend)
  - [Backend](#backend)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
  - [Setting up the Frontend](#setting-up-the-frontend)
  - [Setting up the Backend](#setting-up-the-backend)
- [Deployment](#deployment)

---

## Project Architecture

The project is structured into two main components:
1. **Frontend (`/technova2k27`)**: A Single Page Application (SPA) providing the user interface for participants to register for events, view their tokens, handle payments, and receive confirmation. It also contains an Admin dashboard for organizers.
2. **Backend (`/technova-backend`)**: A microservice handling email automation and auxiliary secure processes via Firebase Admin SDK.

These two services interact primarily through HTTP APIs and Firebase Services (Firestore, Authentication, Hosting).

---

## Key Features

- **Event Registration**: Users can register for various events. The forms validate inputs effectively using `react-hook-form`.
- **Unique Participant Tokens**: Each registration generates a unique token used to identify participants securely.
- **Role-Based Access Control**: Uses Firestore Security Rules to strictly restrict certain actions (like closing a form or accessing admin files) to super-admin users only.
- **Admin Dashboard**: A secure interface where super-admins can monitor event states, start/stop event registrations on the fly, and download participant data (e.g., CSV).
- **Automated Emailing**: A dedicated Express backend with NodeMailer dispatches customized emails (such as confirmation emails or token distributions) to users.
- **Responsive Animations & UI**: Employs React DOM routing, Framer Motion for sophisticated animations, and Material-UI (MUI) alongside TailwindCSS for styling.

---

## Tech Stack

### Frontend
- **Framework**: React 19 + Vite
- **Styling**: TailwindCSS, Material-UI (@mui/material), Emotion, Autoprefixer
- **Animations**: Framer Motion
- **Form Management**: React Hook Form
- **Routing**: React Router DOM
- **Utility**: `qrcode.react`, `lucide-react`
- **Backend as a Service (BaaS)**: Firebase (Authentication, Firestore, Hosting)

### Backend
- **Framework**: Node.js + Express
- **Email Service**: NodeMailer
- **Database/Auth**: Firebase Admin SDK
- **Data Validation**: Zod
- **Utilities**: CORS, dotenv

---

## Prerequisites

- **Node.js**: v18 or beyond is recommended.
- **Firebase Account**: You need a Firebase project set up with Firestore Database and Firebase Authentication enabled.
- **Email Provider**: SMTP details (such as a Gmail app password) are required for the NodeMailer backend service.

---

## Getting Started

### Setting up the Frontend

1. Navigate to the frontend directory:
   ```bash
   cd technova2k27
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file (if not already present) in the `technova2k27` folder and add your Firebase configuration details:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   # Add other required Vite env variables
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The site should be running locally at `http://localhost:5173`.

### Setting up the Backend

1. Navigate to the backend directory:
   ```bash
   cd technova-backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `technova-backend` folder with your service credentials:
   ```env
   PORT=5000
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   # Ensure you provide Firebase Admin service account keys securely if necessary
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   The backend should be running locally at `http://localhost:5000`.

---

## Deployment

### Frontend Deployment
The frontend is pre-configured to be deployed on Firebase Hosting.
1. Authenticate with Firebase CLI:
   ```bash
   firebase login
   ```
2. Initialize and configure if required (the `.firebaserc` and `firebase.json` are already set up):
   ```bash
   firebase init hosting
   ```
3. Build the Vite project and deploy:
   ```bash
   npm run build
   firebase deploy --only hosting
   ```

### Backend Deployment
The backend can be hosted on a standard Node.js rendering platform such as Render, Heroku, or a VPS.
Ensure you properly setup all `.env` secrets on your hosting provider platform and configure the `start` script properly.
