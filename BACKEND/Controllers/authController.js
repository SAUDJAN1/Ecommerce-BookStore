import userModel from "../Models/user.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * =========================
 * SIGN UP
 * =========================
 */
const signUp = async (req, res) => {
  try {
    const { username, email, password, address } = req.body;

    // Basic validation
    if (!username || !email || !password || !address) {
      return res.status(400).json({
        success: false,
        msg: "All required fields must be provided",
      });
    }

    if (username.length < 5) {
      return res.status(400).json({
        success: false,
        msg: "Username must be at least 5 characters long",
      });
    }

    if (password.length < 5) {
      return res.status(400).json({
        success: false,
        msg: "Password must be at least 5 characters long",
      });
    }

    // Check existing user
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        msg: "Email already registered",
      });
    }

    // Create user (password will be hashed by model pre-save hook)
    const user = await userModel.create({
      username,
      email,
      password,
      address,
    });

    res.status(201).json({
      success: true,
      msg: "Registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        address: user.address,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * SIGN IN
 * =========================
 */
const signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, msg: "Email and password required" });

    const user = await userModel.findOne({ email }).select("+password");
    if (!user) return res.status(404).json({ success: false, msg: "Invalid email or password" });

    // Debug info (no sensitive data): whether password hash is present and the role
    console.log("signin: user found?", !!user, "passwordPresent:", !!user.password, "role:", user.role);

    const isMatch = await bcryptjs.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ success: false, msg: "Invalid email or password" });

    const token = jwt.sign(
      { id: user._id, role: user.role }, // Include role in token
      process.env.JWT_SECRET_KEY,
      { expiresIn: "30d" }
    );

    res.status(200).json({
      success: true,
      msg: "Login successful",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        address: user.address,
        role: user.role,
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, msg: "Internal Server Error", error: error.message });
  }
};


/**
 * =========================
 * GET USER INFORMATION
 * =========================
 */
const getUserInformation = async (req, res) => {
  try {
    const { id } = req.user; // ✅ from auth middleware

    const user = await userModel.findById(id).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * UPDATE ADDRESS
 * =========================
 */
const updateAddress = async (req, res) => {
  try {
    const { id } = req.user; // ✅ from auth middleware
    const { address } = req.body;

    if (!address) {
      return res.status(400).json({
        success: false,
        msg: "Address is required",
      });
    }

    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      { address },
      { new: true }
    );

    res.status(200).json({
      success: true,
      msg: "Address updated successfully",
      address: updatedUser.address,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

export {
  signUp,
  signIn,
  getUserInformation,
  updateAddress,
};
