import jwt from "jsonwebtoken";
import { User } from "../models/index.js";

const authMiddleware = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;

    if (!auth) {
      return res.status(401).json({ message: "No token" });
    }

    const token = auth.split(" ")[1];

    const payload = jwt.verify(
      token,
      process.env.JWT_SECRET || "secret"
    );

    const user = await User.findByPk(payload.id);

    if (!user) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.user = user;
    next();

  } catch (err) {
    return res.status(401).json({
      message: "Auth failed",
      error: err.message
    });
  }
};

export default authMiddleware;