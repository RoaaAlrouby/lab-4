import { getUsers, createUser, updateUser, deleteUser,getUserById } from "../models/userModel.js";import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"; 
export const addUser = async (req, res) => {
    const newUserID = await createUser(req.body);
    res.status(201).json({ message: "user added successfully", id: newUserID });
};

export const readUsers = async (req, res) => {
    const users = await getUsers();
    res.json({ data: users });
};

export const readUserById = async (req, res) => {
    const id = req.params.id; 
    const user = await getUserById(id);

    if (user) {
        res.status(200).json({ data: user });
    } else {
        res.status(404).json({ message: "User not found" });
    }
};

export const editUser = async (req, res) => {
    const id = req.params.id;
    await updateUser(id, req.body);
    res.status(200).json({ message: "user updated successfully" });
};

export const removeUser = async (req, res) => {
    const id = req.params.id;
    await deleteUser(id);
    res.status(200).json({ message: "user deleted successfully" });
};


export const register = async (req, res) => {
    const newUserID = await createUser(req.body); 
    res.status(201).json({ 
        message: "Registration successful", 
        id: newUserID 
    });
};


export const signIn = async (req, res) => {
    const user = req.founduser; 

    const token = jwt.sign(
        { id: user.id, email: user.email }, 
        "iti"
    );

    res.json({ 
        message: "Welcome Back..", 
        token: token 
    });
};