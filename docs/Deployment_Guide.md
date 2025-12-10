# Deployment Guide: How to Make KalaKriti Global

To make your application accessible to the world, you need to deploy its three parts to the cloud.

## 1. Database (MongoDB Atlas)
Instead of running MongoDB on your laptop, use MongoDB Atlas, a cloud database service.
1.  Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up.
2.  Create a **Free Cluster**.
3.  In "Database Access", create a database user (username/password).
4.  In "Network Access", allow access from anywhere (`0.0.0.0/0`).
5.  Click **Connect** -> **Connect your application**.
6.  Copy the **Connection String**. It looks like:
    `mongodb+srv://<username>:<password>@cluster0.mongodb.net/kalakriti?retryWrites=true&w=majority`
7.  Replace `<password>` with your actual password.

## 2. Backend (Render.com)
Host your Node.js server so it runs 24/7 in the cloud.
1.  Push your code to **GitHub**.
2.  Sign up for [Render](https://render.com/).
3.  Click **New +** -> **Web Service**.
4.  Connect your GitHub repository.
5.  Settings:
    *   **Root Directory**: `server`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node index.js`
6.  **Environment Variables**:
    *   Key: `MONGODB_URI`
    *   Value: (Paste your MongoDB Atlas connection string from Step 1)
7.  Click **Create Web Service**.
8.  Render will give you a URL (e.g., `https://kalakriti-api.onrender.com`). **Copy this URL.**

## 3. Frontend (Vercel)
Host your React user interface.
1.  Sign up for [Vercel](https://vercel.com/).
2.  Click **Add New...** -> **Project**.
3.  Import your GitHub repository.
4.  Settings:
    *   **Root Directory**: `client`
    *   **Framework Preset**: Vite
5.  **Environment Variables**:
    *   Go to **Settings** -> **Environment Variables**.
    *   Add `VITE_API_URL` with value: `https://kalakriti-api.onrender.com/api` (Use your actual Render URL).
6.  Click **Deploy**.
7.  Vercel will give you a live URL (e.g., `https://kalakriti.vercel.app`).

## Final Check
Now, anyone with the Vercel URL can visit your website.
- When they register/login, the Frontend (Vercel) talks to the Backend (Render).
- The Backend talks to the Database (MongoDB Atlas).
