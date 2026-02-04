import jwt from "jsonwebtoken";
import userModel from "../Models/user.js";
const RequiredSignIn = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader)
      return res.status(401).json({ success: false, msg: "Authorization header missing" });

    const parts = authHeader.split(" ");
    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({ success: false, msg: "Malformed authorization header" });
    }

    const token = parts[1];
    if (!token) return res.status(401).json({ success: false, msg: "Token missing" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, msg: "Invalid token", error: error.message });
  }
};



const isAdmin = async (req, res, next) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({ success: false, msg: "Authentication required" });
    }
    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, msg: "User not found" });
    }
    if (user.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, msg: "Access denied: Admins only" });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: "Error in Admin middleware",
      error: error.message,
    });
  }
};

export { RequiredSignIn, isAdmin };
