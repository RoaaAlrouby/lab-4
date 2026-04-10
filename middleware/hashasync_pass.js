import bcrypt from "bcrypt"

export const hashasyncPassword = (req, res, next) => {
    req.body.password = bcrypt.hashSync(req.body.password, 10)
    next()
}