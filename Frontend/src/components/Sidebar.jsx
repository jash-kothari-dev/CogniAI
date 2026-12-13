import "./Sidebar.css";
import { MyContext } from "../context/MyContext.jsx";
import ChatHistory from "./ChatHistory.jsx";
import { useContext } from "react";
import { v4 as uuidv4 } from 'uuid';
import CogniAILogo from "../assets/CogniAI-logo.png";
import Drawer from "@mui/material/Drawer";
import useMediaQuery from "@mui/material/useMediaQuery";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MenuIcon from '@mui/icons-material/Menu';
import Button from "@mui/material/Button";
import EditNoteIcon from '@mui/icons-material/EditNote';
import Avatar from "@mui/material/Avatar";
import PersonIcon from '@mui/icons-material/Person';
import Typography from "@mui/material/Typography";

function Sidebar({ isOpen, onToggle, onClose }) {
    const {setNewChat, setPrompt, setReply, setCurrThreadId, setPrevChats, currUser} = useContext(MyContext);

    // resets everything and creates a new-chat when the new chat button is clicked
    const createNewChat = () => {
        setNewChat(true);
        setPrompt("");
        setReply(null);
        setCurrThreadId(uuidv4());
        setPrevChats([]);
    }

    // Checks whether the screen is small enough to use the temporary mobile drawer.
    const isMobile = useMediaQuery("(max-width:600px)");
    
    return (
        // Shows over the page on mobile, but stays beside the chat area on larger screens.
        <Drawer className={`sidebar-drawer ${isMobile ? "sidebar-drawer--mobile" : ""} ${isOpen ? "sidebar-drawer--open" : "sidebar-drawer--collapsed"}`} 
                variant={isMobile ? "temporary" : "permanent"} 
                open={isMobile ? isOpen : true} onClose={onClose} >
            <Box className="sidebar-drawer-content">

                {/* Sidebar Header */}
                <Box className={`sidebar-drawer-header ${isOpen ? "sidebar-drawer-header--open" : ""}`}>
                    {isOpen && (
                        <Box className="sidebar-drawer-logo" component="img" src={CogniAILogo} alt="CogniAI" />
                    )}

                    {/* Closes the mobile drawer, while keeping the desktop collapse toggle. */}
                    <IconButton className="sidebar-drawer-toggle" onClick={isMobile ? onClose : onToggle}>
                        {isOpen ? <MenuOpenIcon/> : <MenuIcon/>}
                    </IconButton>
                </Box>
                
                {/* New Chat Button */}
                <Button
                    className={`sidebar-new-chat ${isOpen ? "sidebar-new-chat--open" : ""}`}
                    fullWidth
                    variant="outlined"
                    onClick={createNewChat}
                    startIcon={<EditNoteIcon />}
                >
                    {isOpen ? "New Chat" : ""}
                </Button>
                
                {/* Chat History */}
                {isOpen && (
                    <Box className="sidebar-chat-history">
                        <ChatHistory createNewChat={createNewChat}></ChatHistory>
                    </Box>
                )}

                {/* User Profile at bottom */}
                <Box className="sidebar-profile">
                    
                    <Avatar className="sidebar-profile-avatar">
                        {currUser ? currUser.username[0].toUpperCase() : <PersonIcon/>}
                    </Avatar>

                    {isOpen && (
                        <Typography className="sidebar-profile-name" variant="body2" noWrap>
                            {currUser ? currUser.username : "Guest User"}
                        </Typography>
                    )}
                </Box>

            </Box>
        </Drawer>
    )
}

export default Sidebar;