import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import Alerts from "./Alerts.jsx";
import Navbar from "./Navbar.jsx";
import { MyContext } from "../context/MyContext.jsx";
import { useContext, useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import SendRoundedIcon from '@mui/icons-material/SendRounded';

function ChatWindow({ onToggleSidebar }) {
    const {prompt, setPrompt, setReply, currThreadId, newChat, setNewChat, setPrevChats, setErrorMessage, setAllThreads} = useContext(MyContext);
    const [loading, setLoading] = useState(false);  // state-variable that triggers the loading effect

    // fetches the llm reply of the user input prompt by sending POST req to backend route /api/threads
    const getReply = async() => {
        if(prompt.trim() === "") {  // don't fetch response if the prompt is empty
            return;
        }

        const userMessage = prompt; // storing the prompt in a variable
        setLoading(true);
        setPrompt("");

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: userMessage,
                threadId: currThreadId,
            }),
            credentials: "include"
        };

        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/threads`, options);
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong. Please try again.");
            }
            
            setReply(response.reply);

            // Append new chat to previous chats
            setPrevChats((prevChats) => [
                ...prevChats,
                {role : "user", content : userMessage},
                {role : "assistant", content : response.reply},
            ]);

            if(newChat) {   // if current prompt was from a new-chat, set newchat to false and the current newly created thread in the chathistory list too
                setNewChat(false);
                setAllThreads((prev) => [{ threadId : currThreadId, title : userMessage }, ...prev]);
            }
        } catch(err) {
            console.dir(err.message);
            setPrompt(userMessage);
            setErrorMessage(err.message);
        }

        setLoading(false);  // stop the loading effect when the response genertation is completed
    }

    return (
        // Main Layout
        <Box className="chatWindow">
            <Navbar onToggleSidebar={onToggleSidebar}></Navbar>

            <Stack className="chatLayout" spacing={0}>
                
                {/* Error Message */}
                <Box className="chat-alerts">
                    <Alerts></Alerts>
                </Box>

                {/* Chat Component*/}
                <Chat loading={loading}></Chat>

            </Stack>
            
            <Box className="chatInput">
                <Box className="inputBox">

                    <TextField className="chat-prompt" fullWidth placeholder="Ask anything" variant="outlined" value={prompt}
                        onChange={(evt) => setPrompt(evt.target.value)}
                        onKeyDown={(evt) => {
                            if (evt.key === "Enter" && !loading) {  // only ask for reply when enter key is pressed and no loading effect is actively running
                                evt.preventDefault();
                                getReply();
                            }
                        }}
                        slotProps={{ input: {
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton className="chat-send-button"
                                            onClick={() => {
                                                if(loading) return;
                                                getReply();
                                            }}>
                                            <SendRoundedIcon />
                                        </IconButton>
                                    </InputAdornment>
                                )
                            }
                        }}
                    >
                    </TextField>
                </Box>

            </Box>
        </Box>
    )
}

export default ChatWindow;