import express from "express";
import { addComment, readCommentsByPost ,removeComment,editComment} from "../controller/commentController.js";
import { verifyToken } from "../middleware/verify_token.js"; 

const commentRoutes = express.Router();

commentRoutes.post("/comments", verifyToken, addComment);
commentRoutes.get("/comments/:postId", readCommentsByPost);
commentRoutes.delete("/comments/:id", verifyToken, removeComment);
commentRoutes.put("/comments/:id", verifyToken, editComment);
export default commentRoutes;