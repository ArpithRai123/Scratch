# MSCO Website Rebuild (MERN Stack)

This is a complete modern MERN stack rebuild of the original msco.co.in WordPress website.

## Project Structure
- `/client` - React frontend built with Vite and Tailwind CSS.
- `/server` - Node.js + Express backend with MongoDB and full REST APIs.

## Prerequisites
- Node.js (v18+)
- MongoDB running locally or a MongoDB Atlas URI.
- The original `/MahendraSales/images/` directory should be mapped or placed in `server/public/images/` for local testing.

## Running Locally

### 1. Setup Backend
```bash
cd server
npm install
```
Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/msco_rebuild
```
Start the backend server:
```bash
npm start   # or node server.js
```

### 2. Setup Frontend
```bash
cd client
npm install
```
Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the React development server:
```bash
npm run dev
```
The website will be available at `http://localhost:5173`.

---

## Deployment Guide

### Backend Deployment (Render / Railway / VPS)
1. Push the repository to GitHub.
2. Link the `/server` directory to a new Web Service on Render or Railway.
3. Add Environment Variables (`PORT`, `MONGODB_URI` pointing to Atlas).
4. Build Command: `npm install`
5. Start Command: `node server.js`

### Frontend Deployment (Vercel / Netlify)
1. Push the repository to GitHub.
2. Link the `/client` directory to a new project on Vercel or Netlify.
3. Framework Preset: **Vite**
4. Build Command: `npm run build`
5. Output Directory: `dist`
6. Add Environment Variable: `VITE_API_URL = https://your-backend-url.onrender.com/api`

---
## Features Built
- Fully responsive modern UI matching the original brand colors (`#004c8f`, `#83b735`).
- Dynamic routing using React Router DOM.
- Robust RESTful APIs with Mongoose ODM schemas.
- MVP Admin Dashboard for managing products and categories.
- Tailwind CSS styling for high-performance frontend.
