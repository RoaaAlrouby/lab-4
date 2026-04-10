

import db from "../config/firebase.js";

export const checkEmail = async (req, res, next) => {


    const snapshot = await db.collection("users")
        .where("email", "==", req.body.email)
        .get()

    if (req.path == "/register") {
        if (snapshot.empty) {
            next()
        } else {
            res.status(400).json({ message: "email already exist" })
        }
    } else {
        if (snapshot.empty) {
            res.status(404).json({ message: "please register first, email not found" })
        } else {
            req.founduser = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() }
            next()
        }
    }
}