import express from "express";
import Thread from "../models/Thread.js";
import getOpenrouterAIAPIResponse from "../utils/openrouterai.js";
import wrapAsync from "../utils/wrapAsync.js";
import ExpressError from "../utils/ExpressError.js";
import { isLoggedIn, isUser } from "../middleware.js";

const router = express.Router();

// GET all threads
router.get("/threads", 
    isLoggedIn, 
    wrapAsync(async(req, res, next) => {
        const threads = await Thread.find({
            user: req.user._id
        }).sort({updatedAt : -1});
        // sorting threads based on descending order of updatedAt... most recent chat at top
        
        res.json(threads);
    })
);

// GET a specific thread based on threadID
router.get("/threads/:threadId", 
    isLoggedIn, 
    isUser, 
    wrapAsync(async (req, res, next) => {
        const {threadId} = req.params;
        const thread = await Thread.findOne({threadId});
        
        if(!thread) {
            return next(new ExpressError(404, "This chat could not be found."));
        }

        return res.status(200).json(thread.messages);
    })
);

// DELETE a specific thread based on threadID
router.delete("/threads/:threadId", 
    isLoggedIn, 
    isUser, 
    wrapAsync(async (req, res, next) => {
        const {threadId} = req.params;
        const deletedThread = await Thread.findOneAndDelete({threadId});
    
        if(!deletedThread) {
            return next(new ExpressError(404, "This chat could not be found."));
        }
    
        return res.status(200).json({success: "Chat deleted successfully."});
    })
);

router.post("/threads", 
    isLoggedIn, 
    wrapAsync(async (req, res, next) => {
        const {threadId, message} = req.body;
        
        if(!threadId || !message) {
            return next(new ExpressError(400, "Unable to send your message. Please try again."));
        }
        if(!threadId.trim() || !message.trim()) {
            return next(new ExpressError(400, "Unable to send your message. Please try again."));
        }

        let thread = await Thread.findOne({threadId});   
        if(!thread) {
            // if the thread doesn't exist, create a new thread in DB
            thread = new Thread({
                threadId,
                title : message,
                messages : [{role : "user", content : message}],
                user : req.user._id
            });
        } else {
            if(!thread.user.equals(req.user._id)) {
                return res.status(403).json({error : "You do not have permission to access this chat."});
            }
            
            thread.messages.push({role : "user", content : message});
        }

        const assistantResponse = await getOpenrouterAIAPIResponse(thread.messages);    
        thread.messages.push({role : "assistant", content : assistantResponse});
        thread.updatedAt = new Date();
        await thread.save();

        return res.status(200).json({reply: assistantResponse});
    })
);

export default router;