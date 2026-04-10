import { createPost, getPosts, updatePostById, deletePostById, getUserPosts } from "../models/postModel.js";

export const addPost = async (req, res) => {
    try {
        console.log("Decoded user from token:", req.decoded); 

        if (!req.decoded || !req.decoded.id) {
            return res.status(400).json({ message: "User ID missing from token" });
        }

        const id = await createPost(req.body, req.decoded.id);
        res.status(201).json({ message: "Post added", id });
    } catch (error) {
        res.status(500).json({ message: "Firestore Error", error: error.message });
    }
};

export const readPosts = async (req, res) => {//all posts
    const posts = await getPosts();
    res.json({ data: posts });
};

export const getMyPosts = async (req, res) => {
    const posts = await getUserPosts(req.decoded.id);
    res.json({ data: posts });
};

export const updatePost = async (req, res) => {
    const success = await updatePostById(req.params.id, req.body, req.decoded.id);
    if (success) res.json({ message: "Post updated" });
    else res.status(403).json({ message: "post not found" });
};

export const deletePost = async (req, res) => {
    const success = await deletePostById(req.params.id, req.decoded.id);
    if (success) res.json({ message: "Post deleted" });
    else res.status(403).json({ message: "post not found" });
};