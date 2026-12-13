import "./Navbar.css";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MyContext } from "../context/MyContext.jsx";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MenuIcon from '@mui/icons-material/Menu';
import { v4 as uuidv4 } from 'uuid';

function Navbar({ onToggleSidebar }) {
    const navigate = useNavigate();
    const {currUser, setCurrUser, setSuccessMessage, setErrorMessage, setPrevChats, setNewChat, setAllThreads, setPrompt, setReply, setCurrThreadId} = useContext(MyContext);

    // logs out the user by sending a POST req to backend route /api/logout and clears the current chat before returning to the home page.
    const handleLogout = async () => {
        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/logout`, {method: "POST", credentials: "include"});
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong. Please try again.");
            }

            navigate("/");  // after successfull logout, redirect back to home page

            setAllThreads([]);
            setCurrUser(null);

            // Reset Chat State
            setPrompt("");
            setReply(null);
            setPrevChats([]);
            setNewChat(true);
            setCurrThreadId(uuidv4());
            setErrorMessage("");
            
            setSuccessMessage(response.success);
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    // Stores the button that opens the mobile account menu.
    const [menuAnchor, setMenuAnchor] = useState(null);
    const isMenuOpen = Boolean(menuAnchor);

    const openMenu = (event) => {
        setMenuAnchor(event.currentTarget);
    }
    const closeMenu = () => {
        setMenuAnchor(null);
    }
    // Closes the mobile menu before using the same logout process as the desktop button.
    const handleMobileLogout = () => {
        closeMenu();
        handleLogout();
    }

    return (
        <Box sx={{ 
            width : "100%", 
            backgroundColor : "#000000", 
            position: "sticky", 
            top : 0, 
            flexShrink : 0}}>

            <AppBar position="static" sx={{backgroundColor : "transparent"}}>
                <Toolbar variant="dense" sx={{ minHeight : 0, py : 0.5}}>
                
                    {/* Shows the Sidebar toggle only where the parent provides the mobile drawer control. */}
                    {onToggleSidebar && (
                        <IconButton className="navbar-sidebar-toggle" onClick={onToggleSidebar} >
                            <MenuIcon />
                        </IconButton>
                    )}

                    <Typography variant="h6" component="div" align="left" sx={{ flexGrow: 1, pl: 0, fontWeight : 600, fontSize : "1rem" }}>
                        <Link to="/" style={{textDecoration : "none", color : "inherit"}}>
                            CogniAI
                        </Link>
                    </Typography>
                    
                    {/* Shows account buttons directly in the Navbar on larger screens. */}
                    <Box className="navbar-desktop-actions">
                        {currUser ? (
                            <Button color="inherit" onClick={handleLogout} sx={{textTransform : "none"}}>Logout</Button>
                        ) : (
                            <>
                                <Button color="inherit" component={Link} to="/signup" sx={{textTransform : "none"}}>SignUp</Button>
                                <Button color="inherit" component={Link} to="/login" sx={{textTransform : "none"}}>Login</Button>
                            </>
                        )}
                    </Box>

                    {/* Opens the compact account menu used on smaller screens. */}
                    <IconButton className="navbar-mobile-menu" id="navbar-menu-button" onClick={openMenu} >
                        <MenuIcon />
                    </IconButton>

                    {/* Uses the current user state to show the correct mobile account options. */}
                    <Menu id="navbar-menu" anchorEl={menuAnchor} open={isMenuOpen} onClose={closeMenu}
                        slotProps={{ paper: { className: "navbar-menu-paper" } }}
                    >
                        {currUser ? (
                            <MenuItem onClick={handleMobileLogout}>Logout</MenuItem>
                        ) : (
                            <>
                                <MenuItem component={Link} to="/signup" onClick={closeMenu}>SignUp</MenuItem>
                                <MenuItem component={Link} to="/login" onClick={closeMenu}>Login</MenuItem>
                            </>
                        )}
                    </Menu>

                </Toolbar>
            </AppBar>

        </Box>
    )
}

export default Navbar;