// openrouter responses api documentation - https://openrouter.ai/docs/api_reference/responses/overview
// openai responses api documentation - https://developers.openai.com/api/reference/responses/overview

import express from "express";
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";
import authRoutes from "./routes/user.js";
import ExpressError from "./utils/ExpressError.js";
import session from 'express-session';
import MongoStore from 'connect-mongo';
import passport from "passport";
import LocalStrategy from "passport-local";
import passportLocalMongoose from "passport-local-mongoose";
import User from "./models/User.js";

const app = express();
app.set("trust proxy", 1);
const PORT = process.env.PORT || 8080;

const connectToDB = async () => {
    await mongoose.connect(process.env.MONGODB_URI);
}
connectToDB()
        .then(() => console.log("Connected to Database!"))
        .catch((err) => console.log("Failed to connect to Database", err));

app.use(express.json());    // it will parse the incoming request
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true
}));

const store = MongoStore.create({
    mongoUrl: process.env.MONGODB_URI,
    crypto: {
        secret: process.env.SECRET
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Error in MONGO SESSION STORE", err);
});

const isProd = process.env.NODE_ENV === "production";
const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,  // expiry-date of cookie
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true, // prevent from cross-scripting attack
        secure: isProd,
        sameSite: isProd ? "none" : "lax"
    },
}

app.use(session(sessionOptions));
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use("/api", chatRoutes);
app.use("/api", authRoutes);

app.all("/{*splat}", (req, res, next) => {
    next(new ExpressError(404, "The requested page was not found."));
});

// error handling middleware
app.use((err, req, res, next) => {
    let {statusCode = 500, message = "Something went wrong. Please try again."} = err;
    res.status(statusCode).json({error : message});
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});