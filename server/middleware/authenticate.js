import jwt from "jsonwebtoken";
import User from "../models/User.js";

// Who are you? Checks the token loads the current user.
export async function protect(req, res, next) {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) console.log(401, "Please login")

    let payload;
    try {
        payload = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        console.log(401, "Your session has expired. Please login again");
    };
    const user = await User.findById(payload.id);
    if (!user || !user.active) {
        console.log(401, "please log in");
    };
    req.user = user;
    next();
};

// What may you do? Use after protect,
export function authorize(...roles) {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            console.log(403, "You do not have permisssion to do this");
        }
        next();
    };
}