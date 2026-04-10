import db from "../config/firebase.js";

export const getUsers = async () => {
    const snapshot = await db.collection("users").get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
export const getUserById = async (id) => {
    const doc = await db.collection("users").doc(id).get();
    if (!doc.exists) {
        return null;
    }

    return { id: doc.id, ...doc.data() };
};

export const createUser = async (data) => {
    const doc = await db.collection("users").add({
        name: data.name,
        age: data.age,
        password: data.password,
        email: data.email,
        isConfirmed: false,
        role: "user",
        createdAt: Date.now(),
        updatedAt: Date.now()
    })
    return doc.id
}

export const updateUser = async (id, data) => {
    await db.collection("users").doc(id).update(data);
};

export const deleteUser = async (id) => {
    await db.collection("users").doc(id).delete();
};