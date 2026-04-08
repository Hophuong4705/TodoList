import users from "../models/users.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const exist = await users.findOne({ $or: [{ username }, { email }] });
        if (exist) return res.status(400).json({ message: "User exists" });

        const hash = await bcrypt.hash(password, 10);
        const user = await users.create({ username, email, password: hash });
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await users.findOne({ username });
        if (!user) return res.status(400).json({ message: "Not found!" });

        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(400).json({ message: "Wrong password!" });

        const token = jwt.sign(
            { id: user._id }, 
            process.env.SECRET_KEY, 
            { expiresIn: process.env.EXPIRE || "24h" }
        );

        res.json({ user, token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};