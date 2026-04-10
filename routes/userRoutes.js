import express from "express";
import { readUsers, readUserById, addUser, editUser, removeUser, register, signIn } from "../controller/userController.js";
import { checkEmail } from "../middleware/check_email.js";
import { hashasyncPassword } from "../middleware/hashasync_pass.js";
import {matchPassword} from "../middleware/match_pass.js";
const userRoutes = express.Router();

userRoutes.get("/users", readUsers);
userRoutes.post("/users", addUser);
userRoutes.put("/users/:id", editUser);
userRoutes.get("/users/:id", readUserById);
userRoutes.delete("/users/:id", removeUser);
userRoutes.post("/register",checkEmail, hashasyncPassword,register);
userRoutes.post("/signIn",checkEmail,matchPassword,signIn);
export default userRoutes;