import './App.css';
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import Signup from "./pages/Signup.jsx";
import Login from "./pages/Login.jsx";
import { MyContext } from "./context/MyContext.jsx";
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv4());
  const [prevChats, setPrevChats] = useState([]); // stores all chats of current thread
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [currUser, setCurrUser] = useState(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);  // Shares the mobile Sidebar open state between the Navbar toggle and the Sidebar drawer
  const toggleSidebar = () => {
    setIsSidebarOpen((isOpen) => !isOpen);
  };
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  // Makes shared chat, alert and user details available to all child components
  const providerValues = {
    prompt, setPrompt,
    reply, setReply,
    currThreadId, setCurrThreadId,
    prevChats, setPrevChats,
    newChat, setNewChat,
    allThreads, setAllThreads,
    errorMessage, setErrorMessage,
    successMessage, setSuccessMessage,
    currUser, setCurrUser,
  };

  // Checks whether a user is already signed in when the app renders
  useEffect(() => {
    const getCurrentUser = async() => {
      try {
        let jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/users/me`, {
          credentials: "include"
        });
        let response = await jsonResponse.json();

        if (!jsonResponse.ok) {
          throw new Error(response.error || "Something went wrong. Please try again.");
        }

        setCurrUser(response.user);
      } catch(err) {
        console.log(err);
        setCurrUser(null);
      }
    };

    getCurrentUser();
  }, []);

  return (
    <BrowserRouter>
      <div className='app'>
        <MyContext value={providerValues}>
          <Routes>
            {/* Keeps the Sidebar and ChatWindow connected through the shared Sidebar state */}
            <Route path="/" element={
              <>
                <Sidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} onClose={closeSidebar} />
                <ChatWindow onToggleSidebar={toggleSidebar} />
              </>
            } />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </MyContext>
      </div>
    </BrowserRouter>
  );
}

export default App;