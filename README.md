# KalaKriti - Digital Art Ecosystem

## Project Overview
KalaKriti is a full-stack web application designed to connect artists and art enthusiasts. It provides a platform for artists to showcase and sell their work, and for customers to discover and purchase unique digital art.

## Features
- **User Authentication**: Secure Login and Registration for Artists and Customers.
- **Artist Dashboard**: Upload, Edit, and Delete artworks. View personal portfolio.
- **Marketplace**: Browse all available artworks with details.
- **Responsive Design**: Modern, dark-themed UI built with React and CSS.
- **REST API**: Node.js/Express backend with MongoDB database.

## Tech Stack
- **Frontend**: React (Vite), CSS3
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

## How to Run

### 1. Start the Backend Server
Open a terminal in the `seproject` directory:
```bash
cd server
npm install
node index.js
```
The server will start on `http://localhost:5000`.

### 2. Start the Frontend Application
Open a **new** terminal in the `seproject` directory:
```bash
cd client
npm install
npm run dev
```
The application will be available at `http://localhost:5173`.

## Usage
1. **Register**: Create a new account. Select "Artist" role to upload art.
2. **Login**: Log in with your credentials.
3. **Dashboard**: 
   - If you are an **Artist**, you can add new artworks, view your list, edit details, or delete them.
   - If you are a **Customer**, you can view your profile info (purchase history features coming soon).
4. **Marketplace**: Browse artworks uploaded by all artists.

## UML Design
See `docs/UML_Design.md` for Use Case, Class, and Sequence diagrams.
