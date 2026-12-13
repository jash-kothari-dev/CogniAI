import "./Signup.css";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../context/MyContext";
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

function Login() {
    const { setErrorMessage, setCurrUser, setSuccessMessage, setNewChat, setPrompt, setReply, setPrevChats, setCurrThreadId } = useContext(MyContext);
    let [user, setUser] = useState({
        username: "",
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

    // sends login request to backend route /api/login when the form is submitted
    const handleSubmit = async (event) => {
        event.preventDefault();

        const options = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user),
            credentials: "include"
        };
        try {
            const jsonResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, options);
            const response = await jsonResponse.json();
            
            if (!jsonResponse.ok) {
                throw new Error(response.error || "Something went wrong. Please try again.");
            }

            setUser({   // clears the input field when the user has logged in successfully
                username: "",
                password: "",
            });

            navigate("/");  // redirects to user to home page after successfull login
            setCurrUser(response.user);
            setSuccessMessage("Welcome back to CogniAI!");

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
                        <Typography className="auth-title" variant="h5" component="h1">Login</Typography>
                        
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
                                label="Password"
                                name="password"
                                value={user.password}
                                onChange={handleInputChange}
                                type="password"
                                fullWidth
                            />

                            <Button className="auth-submit" type="submit" color="success" variant="contained">Login</Button>
                        </Stack>

                    </CardContent>
                </Card>
                
            </Box>
        </Box>
    );
}

export default Login;