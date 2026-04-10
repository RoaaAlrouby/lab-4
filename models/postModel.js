import db from "../config/firebase.js";

const postsCollection = db.collection("posts");

export const createPost = async (data, userId) => {
    const doc = await postsCollection.add({
        title: data.title,
        content: data.content,
        user: userId,
        createdAt: Date.now()
    });
    return doc.id;
};

export const getPosts = async () => {
    const snapshot = await postsCollection.get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const getUserPosts = async (userId) => {
    const snapshot = await postsCollection.where("user", "==", userId).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const updatePostById = async (id, data, userId) => {
    const doc = await postsCollection.doc(id).get();
    if (doc.exists && doc.data().user === userId) {
        await postsCollection.doc(id).update(data);
        return true;
    }
    return false;
};

export const deletePostById = async (id, userId) => {
    const doc = await postsCollection.doc(id).get();
    if (doc.exists && doc.data().user === userId) {
        await postsCollection.doc(id).delete();
        return true;
    }
    return false;
};