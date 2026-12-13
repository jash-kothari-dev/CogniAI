# CogniAI

CogniAI is a full-stack AI chatbot project built using React, Node.js, Express.js, and MongoDB. It uses the OpenRouter API to generate AI responses and allows users to create an account, manage separate chat conversations, and revisit their chat history.

## Live Demo

The application is deployed on Render and is available here: [CogniAI](https://cogniai-1.onrender.com/).

## What it does

1. Create an account, log in, and log out using username and password authentication.
2. Send prompts and receive AI-generated responses through the OpenRouter API.
3. Create separate chat threads and save conversations in MongoDB.
4. View previous chats, switch between threads, and delete conversations. Each user's chat history is kept separate.
5. Display the latest AI response with a word-by-word typing effect, Markdown formatting, and syntax-highlighted code blocks.
6. Use a dark-themed, responsive chat interface with a collapsible sidebar, mobile navigation drawer, and loading indicator.

## Tech stack

- **Frontend:** React, Vite, Material UI, React Router, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication and sessions:** Passport.js, passport-local-mongoose, express-session, connect-mongo
- **AI integration:** OpenRouter API
- **Additional libraries:** React Markdown, remark-gfm, rehype-highlight, react-spinners, UUID

## Project structure

```text
CogniAI/
├── Backend/
│   ├── middleware.js
│   ├── models/
│   │   ├── Thread.js
│   │   └── User.js
│   ├── routes/
│   │   ├── chat.js
│   │   └── user.js
│   ├── utils/
│   │   ├── ExpressError.js
│   │   ├── openrouterai.js
│   │   └── wrapAsync.js
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Alerts.jsx
│   │   │   ├── Chat.jsx
│   │   │   ├── ChatHistory.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── context/
│   │   │   └── MyContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   └── Signup.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── .gitignore
```
