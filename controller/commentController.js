import { createComment, getPostComments, deleteComment, updateComment } from "../models/commentModel.js";

export const addComment = async (req, res) => {
    const comment = await createComment(req.body, req.decoded.id);
    res.status(201).json({ message: "Comment added", data: comment });
};

export const readCommentsByPost = async (req, res) => {
    const comments = await getPostComments(req.params.postId);
    res.json({ data: comments });
};

export const removeComment = async (req, res) => {
    const success = await deleteComment(req.params.id, req.decoded.id);
    if (success) res.json({ message: "Comment deleted" });
    else res.status(403).json({ message: "comment not found or not authorized" });
};

export const editComment = async (req, res) => {
    const success = await updateComment(req.params.id, req.body, req.decoded.id);
    if (success) res.json({ message: "Comment updated" });
    else res.status(403).json({ message: "comment not found" });
};