import db from "../config/firebase.js";

const commentsCollection = db.collection("comments");

export const createComment = async (data, userId) => {
    const doc = await commentsCollection.add({
        text: data.text,
        postId: data.postId,
        createdBy: userId,
        createdAt: Date.now()
    });
    return { id: doc.id };
};

export const getPostComments = async (postId) => {
    const snapshot = await commentsCollection.where("postId", "==", postId).get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};


export const deleteComment = async (id, userId) => {
    const doc = await commentsCollection.doc(id).get();
    if (doc.exists && doc.data().createdBy === userId) {
        await commentsCollection.doc(id).delete();
        return true;
    }
    return false;
};

export const updateComment = async (id, data, userId) => {
    const doc = await commentsCollection.doc(id).get();
    if (doc.exists && doc.data().createdBy === userId) {
        await commentsCollection.doc(id).update({ text: data.text });
        return true;
    }
    return false;
};