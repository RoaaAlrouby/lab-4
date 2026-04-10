import express from "express";
import { addPost, readPosts, updatePost, deletePost, getMyPosts } from "../controller/postController.js";
import { verifyToken } from "../middleware/verify_token.js";

const postRoutes = express.Router();

postRoutes.get("/posts", readPosts);
postRoutes.get("/posts/my", verifyToken, getMyPosts);
postRoutes.post("/posts", verifyToken, addPost);
postRoutes.put("/posts/:id", verifyToken, updatePost);
postRoutes.delete("/posts/:id", verifyToken, deletePost);

export default postRoutes;