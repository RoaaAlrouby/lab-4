import bcrypt from "bcrypt"

export const matchPassword = (req, res, next) => {
    const checkPassword = bcrypt.compareSync(req.body.password, req.founduser.password)
    if (checkPassword) {
        next();
    } else {
        res.status(400).json({ message: "wrong password,please try again" })
    }
}