import "./Signup.css";
import { MyContext } from "../context/MyContext";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';
import Alerts from "../components/Alerts";
import Navbar from "../components/Navbar";
import Box from '@mui/material/Box';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

function Signup() {
    const {setErrorMessage, setCurrUser, setSuccessMessage, setNewChat, setPrompt, setPrevChats, setReply, setCurrThreadId} = useContext(MyContext);
    let [user, setUser] = useState({
        username: "",
        email: "",
        password: "",
    });

    const navigate = useNavigate();

    // handler to handle change in the input fields
    const handleInputChange = (event) => {
        let fieldName = event.target.name;
        let newValue = event.target.value;

        setUser((currData) => ({
            ...currData,
            [fieldName] : newValue,
        }));
    };

    // sends signup request to backend route /api/signup when the form is submitted
    const handleSubmit = async (event) => {
        event.preventDefault();

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({user}),
            credentials: "include"
        };

        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/signup`, options);
            const response = await jsonResponse.json();

            if (!jsonResponse.ok) { // error handling or response
                throw new Error(response.error || "Something went wrong. Please try again.");
            }
            
            setUser({   // clears the input fields after the user has signed in successfully
                username: "",
                email: "",
                password: "",
            });

            navigate("/");  // redirects to home page after successfull signup
            setCurrUser(response.user);
            setSuccessMessage("Welcome to CogniAI!");

            // Reset Chat State
            setPrompt("");
            setReply(null);
            setPrevChats([]);
            setNewChat(true);
            setCurrThreadId(uuidv4());
            setErrorMessage("");
        } catch(err) {
            console.dir(err.message);
            setErrorMessage(err.message);
        }
    }

    return (
        <Box className="auth-page">
            <Navbar />
            <Box className="auth-content">
                <Box className="auth-alerts">
                    <Alerts />
                </Box>

                <Card className="auth-card">
                    <CardContent className="auth-card-content">
                        <Typography className="auth-title" variant="h5" component="h1">Create Account</Typography>
                        
                        <Stack className="auth-form" component="form" spacing={3} onSubmit={handleSubmit}>
                            <TextField
                                className="auth-input"
                                required
                                id="outlined-required"
                                label="Username"
                                name="username"
                                value={user.username}
                                onChange={handleInputChange}
                                type="text"
                                fullWidth
                            />
                            <TextField
                                className="auth-input"
                                required
                                id="outlined-required"
                                label="Email"
                                name="email"
                                value={user.email}
                                onChange={handleInputChange}
                                type="email"
                                fullWidth
                            />
                            <TextField
                                className="auth-input"
                                required
                                id="outlined-required"
                                label="Password"
                                name="password"
                                value={user.password}
                                onChange={handleInputChange}
                                type="password"
                                fullWidth
                            />

                            <Button className="auth-submit" type="submit" color="success" variant="contained">Sign Up</Button>
                        </Stack>

                    </CardContent>
                </Card>
                
            </Box>
        </Box>
    );
}

export default Signup;