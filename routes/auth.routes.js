import express from "express";
const authRouter = express.Router();
import { registerUser, loginUser } from "../controllers/auth.controller.js";

// Register route
authRouter.post("/register", registerUser);
// Login route
authRouter.post("/login", loginUser);
export default authRouter;