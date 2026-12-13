import express from "express";
import User from "../models/User.js";
import wrapAsync from "../utils/wrapAsync.js";
import ExpressError from "../utils/ExpressError.js"
import passport from "passport";

const router = express.Router();

// route handler for registering the user
router.post("/signup", 
    wrapAsync(async(req, res, next) => {
        const {username, email, password} = req.body.user;
       
        if(!username.trim() || !email.trim() || !password.trim()) {
            return next(new ExpressError(400, "Please complete all required fields."));
        }

        const newUser = new User({email, username});
        const registeredUser = await User.register(newUser, password);

        // after the user has signed in, login the user
        req.login(registeredUser, (err) => {
            if(err) {
                return next(err);
            }

            return res.status(201).json(
                { user : {
                    username : req.user.username,
                    email : req.user.email,
                    _id : req.user._id
                }}
            );
        });
    })
);

// route handler for authenticating the user
router.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if(err) {
            return next(err);
        }
        if(!user) {
            return res.status(401).json({ error : "Invalid username or password." });
        }

        req.login(user, (loginErr) => {
            if(loginErr) {
                return next(loginErr);
            }
            return res.status(200).json({
                user : {
                    username : req.user.username,
                    email : req.user.email,
                    _id : req.user._id,
                }
            })
        });
    })(req, res, next);
});

// route handler to logout user
router.post("/logout", 
    (req, res, next) => {
        req.logout((err) => {
            if(err) {
                return next(err);
            }
        });
        return res.status(200).json({success: "You have been logged out successfully."});
    }
);

// GET the logged-in user's details
router.get("/users/me", (req, res) => {
    return res.json(
        {user : req.isAuthenticated() ? 
            {
                username : req.user.username,
                email : req.user.email,
                _id : req.user._id
            } : null
        }
    );
});

export default router;