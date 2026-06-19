# AI & Robotics Summer Workshop Landing Page

A complete production-ready full-stack landing page for an educational workshop, built with React, Tailwind CSS, TypeScript, Node.js, Express, and MongoDB.

## Project Structure

- `/client` - React frontend (Vite)
- `/server` - Node.js + Express backend

## Features

- Modern, responsive, and dynamic UI
- Hero section, Workshop Details, Learning Outcomes, FAQs
- Registration form with client-side and server-side validation
- MongoDB integration to save enquiries

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)

### Environment Variables

1. Copy `.env.example` to `.env` in the root folder (or inside the server folder depending on your setup).
2. Configure the variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/workshop
   ```

### Installation

1. Install backend dependencies:
   ```bash
   cd server
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd client
   npm install
   ```

### Running Locally

1. Start the backend server:
   ```bash
   cd server
   npm run dev
   ```

2. Start the frontend development server:
   ```bash
   cd client
   npm run dev
   ```

The frontend will be available at `http://localhost:5173` and the backend at `http://localhost:5000`.

## Deployment

### Frontend (Vercel)
The `client` directory can be deployed directly to Vercel. Connect your repository and set the root directory to `client`. Ensure you set the environment variable for the API base URL if needed.

### Backend (Render / Railway)
The `server` directory can be deployed to Render or Railway as a Web Service.
- Build command: `npm install`
- Start command: `node server.js`
- Set `MONGODB_URI` in the environment variables on the platform.
