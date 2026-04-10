import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    const token = req.headers.token;
    
    if (!token) {
        return res.status(401).json({ message: "token not provided" });
    }

    jwt.verify(token, "iti", (err, decoded) => {
        if (err) {
            res.status(401).json({ message: "invalid token" });
        } else {
            req.decoded = decoded;
            next();
        }
    });
};