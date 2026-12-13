import List from "@mui/material/List";
import "./ChatHistory.css";
import { MyContext } from "../context/MyContext";
import { useEffect, useContext } from "react";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from '@mui/icons-material/Delete';

function ChatHistory({ createNewChat }) {
    const {allThreads, setAllThreads, currThreadId, setNewChat, setReply, setCurrThreadId, setPrevChats, setErrorMessage, currUser, setSuccessMessage} = useContext(MyContext);

    // fetches all threads of the user by sending a GET req on backend route /api/threads
    const getAllThreads = async() => {
        if(!currUser) {
            setAllThreads([]);
            return;
        }

        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/threads`, {
                method: "GET",
                credentials: "include"
            });
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong. Please try again.");
            }
            
            // all the threads of the user, only the title and threadId of each thread
            const filteredData = response?.map((thread) => ({threadId: thread.threadId, title: thread.title}));
            setAllThreads(filteredData);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    // Calls getAllThreads for execution whenever the current working thread changes or when any of the login, signup, logout activity happens
    useEffect(() => {
        getAllThreads();
    }, [currThreadId, currUser]);

    // Changes the curr working thread and fetches all its messages by sending GET req on /api/threads/:threadId, whenever any of the past thread is selected
    const changeThread = async (newThreadId) => {
        setCurrThreadId(newThreadId);

        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/threads/${newThreadId}`, {
                method: "GET",
                credentials: "include"
            });
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong. Please try again.");
            }

            setPrevChats(response);
            setNewChat(false);
            setReply(null);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    // deletes a thread whenever the delete button of the thread is clicked by sending a DELETE request to /api/threads/:threadId
    const deleteThread = async (threadId) => {
        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/threads/${threadId}`, {
                method : "DELETE",
                credentials: "include"
            });
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong. Please try again.");
            }

            setAllThreads(prev => prev.filter((thread) => thread.threadId !== threadId));
            if(threadId === currThreadId) {
                createNewChat();
            }
            setSuccessMessage(response.success);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    return (
        <List className="chat-history-list">
            { allThreads?.map((thread) => (
                <ListItem className="chat-history-item" key={thread.threadId} disablePadding>
                        
                    <ListItemButton className="chat-history-item-button" selected={thread.threadId === currThreadId} onClick={() => changeThread(thread.threadId)} >
                        <ListItemText className="chat-history-item-title" primary={thread.title} slotProps={{primary : {noWrap : true}}} />
                    </ListItemButton>

                    <IconButton className="chat-history-delete-button" size="small"
                        onClick={(e) => {
                            e.stopPropagation();
                            deleteThread(thread.threadId);
                        }}
                    >
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                
                </ListItem>
            ))}
        </List>
    )
}

export default ChatHistory;