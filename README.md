# Chat Application

This project is a real-time chat application that allows users to send and receive messages instantly. It demonstrates real-time communication, user interaction, and full-stack integration.

---

## Tech Stack

**Frontend**

* React.js
* JavaScript
* Axios
* CSS / Tailwind CSS

**Backend**

* Node.js
* Express.js
* Socket.IO
* MongoDB (optional for message storage)

---

## Features

* Real-time messaging using Socket.IO
* Send and receive messages instantly
* Multiple users support
* User join and leave notifications
* Message display without page refresh
* Responsive user interface

---

## Project Structure

```id="g9p3k7"
project-root/
│
├── frontend/
│   ├── src/
│   └── package.json
│
├── backend/
│   ├── server.js
│   └── socket.js
│
└── README.md
```

---

## Installation & Setup

### 1. Clone the repository

```id="c5m2d8"
git clone https://github.com/your-username/chat-application.git
cd chat-application
```

---

### 2. Backend Setup

```id="n7x4q1"
cd backend
npm install
npm start
```

Backend runs at:

```id="t3k6p9"
http://localhost:5000
```

---

### 3. Frontend Setup

Open a new terminal:

```id="r2w8v5"
cd frontend
npm install
npm run dev
```

Frontend runs at:

```id="u1j9l4"
http://localhost:5173
```

---

## How It Works

* Users connect to the server using Socket.IO
* Messages are sent to the server
* Server broadcasts messages to all connected users
* Messages appear instantly without page reload

---

## Future Improvements

* User authentication
* Private chat (one-to-one)
* Group chat rooms
* Message history storage
* Typing indicator
* Online/offline status

---

## Author

Naresh PM
MERN Stack Developer

---

## Purpose

This project is created for learning and portfolio purposes to demonstrate real-time communication using Socket.IO.
