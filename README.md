# Concordia 💬

A real-time full-stack chat application built with the MERN stack and Socket.IO.

Concordia allows users to securely create accounts, authenticate, find other users, and communicate through real-time one-to-one messaging.

Built with React.js, Node.js, Express.js, MongoDB, JWT, Socket.IO, Tailwind CSS, and DaisyUI.

---

## ✨ Features

- 🔐 JWT-based authentication and authorization
- 👤 User registration and login
- 💬 Real-time one-to-one messaging
- 🟢 Online user presence
- 👥 Conversation management
- 🖼️ User profile pictures
- 🔒 Protected application routes
- ⚡ Real-time communication using Socket.IO
- 📱 Responsive chat interface
- 🎨 Modern UI with Tailwind CSS and DaisyUI
- 🛡️ Client-side and server-side error handling
- 🗄️ MongoDB database persistence

---

## 🛠️ Tech Stack

### Frontend

- React.js
- JavaScript
- Tailwind CSS
- DaisyUI
- Zustand
- Socket.IO Client

### Backend

- Node.js
- Express.js
- Socket.IO
- JWT
- bcrypt
- Cookie Parser

### Database

- MongoDB
- Mongoose

---

## 🏗️ Project Structure

~~~text
Concordia/
│
├── backend/
│   ├── controllers/
│   ├── db/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│
├── .gitignore
├── LICENSE
├── package.json
└── README.md
~~~

---

## 🔄 How It Works

The application uses React for the frontend, Express and Node.js for the backend, MongoDB for data persistence, and Socket.IO for real-time communication.

~~~text
React Frontend
      │
      ├──────── REST API ────────► Express Server
      │                                  │
      │                                  ▼
      │                              MongoDB
      │
      └──────── Socket.IO ───────► Socket.IO Server
                                         │
                                         ▼
                                  Real-Time Events
~~~

---

## 🔐 Authentication

Concordia uses JWT-based authentication.

The authentication flow is:

~~~text
User
 │
 ▼
Signup / Login
 │
 ▼
Express API
 │
 ▼
Validate Credentials
 │
 ▼
bcrypt Password Handling
 │
 ▼
JWT Authentication
 │
 ▼
Authentication Cookie
 │
 ▼
Protected API Requests
~~~

Passwords are securely handled using bcrypt rather than being stored as plain text.

---

## 💬 Real-Time Messaging

Socket.IO is used to provide real-time communication between connected users.

When a user sends a message:

~~~text
User A
  │
  ▼
React Client
  │
  ▼
Socket.IO
  │
  ▼
Node.js Server
  │
  ├──────────────► MongoDB
  │
  ▼
User B
~~~

Messages can be delivered to connected users without requiring a page refresh.

---

## 🗄️ Database Design

The application uses MongoDB with Mongoose.

### User

Stores account and profile information.

~~~text
User
├── fullName
├── username
├── password
├── gender
├── profilePic
├── createdAt
└── updatedAt
~~~

### Conversation

Stores conversation participants and associated messages.

~~~text
Conversation
├── participants[]
└── messages[]
~~~

### Message

Stores individual message information.

~~~text
Message
├── senderId
├── receiverId
├── message
├── senderProfilePic
├── senderUsername
├── createdAt
└── updatedAt
~~~

---

## 📸 Screenshots

Screenshots of the application will be added here.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have:

- Node.js
- npm
- MongoDB

### 1. Clone the repository

~~~bash
git clone https://github.com/Sanskriti12Ag/Concordia.git
cd Concordia
~~~

### 2. Install dependencies

~~~bash
npm install
~~~

### 3. Configure environment variables

Create a `.env` file with the following variables:

~~~env
PORT=5000
MONGO_DB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
~~~

Do not commit your `.env` file to GitHub.

### 4. Build the application

~~~bash
npm run build
~~~

### 5. Start the application

~~~bash
npm start
~~~

The application will run on:

~~~text
http://localhost:5000
~~~

---

## 🔮 Future Improvements

- ✍️ Typing indicators
- ✓✓ Message read receipts
- 👥 Group conversations
- 🔍 Message search
- 🗑️ Message deletion
- 🔔 Improved notifications
- 📎 File and image sharing
- ☁️ Cloud media storage
- 🚀 Production deployment

---

## 🎯 What I Learned

Through this project, I gained practical experience with:

- Full-stack MERN application architecture
- REST API development
- JWT authentication
- Password hashing with bcrypt
- MongoDB and Mongoose
- Real-time communication using Socket.IO
- React state management
- Protected routes
- Client-server communication
- Error handling
- Responsive UI development

---

## 👩‍💻 Author

**Sanskriti Agarwal**

Computer Science Engineering

GitHub: https://github.com/Sanskriti12Ag

---

⭐ If you find this project interesting, feel free to explore the code.
