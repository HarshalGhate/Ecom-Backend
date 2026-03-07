import express from "express";
const userRouter = express.Router();
import { registerUser, loginUser } from "../controllers/user.controller.js";

// Register route
userRouter.post("/register", registerUser);
// Login route
userRouter.post("/login", loginUser);
export default userRouter;