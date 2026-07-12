Blogging Application

A full-stack Blogging Application built with the MERN Stack that allows users to create, manage, and explore blog posts through a secure authentication system. The application provides a clean and responsive interface with complete CRUD functionality for blogs.

🚀 Features

🔐 User Authentication (Register & Login)

🔑 JWT-based Authorization

👤 User Profile Management

✍️ Create Blog Posts

🌍 View Public Blog Feed

📄 Individual Blog Pages(building..)

🔍 Responsive and Modern UI

⚡ RESTful API Architecture

🛡️ Protected Routes

📱 Mobile Friendly

🛠️ Tech Stack


Frontend

React.js

Vite

React Router

Tailwind CSS

JavaScript

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

bcrypt

CORS

dotenv


⚙️ Installation

Clone the repository

git clone https://github.com/your-username/blogging-application.git

Move into the project

cd blogging-application

Backend Setup

cd backend

npm install


Create a .env file

PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173

Start backend

npm run dev
Frontend Setup
cd frontend
npm install

Create a .env file

VITE_API_URL=http://localhost:3000

Run frontend

npm run dev