import mongoose from "mongoose";
import userModel from "../Models/user.js";
import bookModel from "../Models/book.js";

// Add to Cart
const addToCart = async (req, res) => {
  try {
    const bookId = req.body.bookId; // send bookId in body
    const userId = req.user.id; // ✅ from JWT

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ msg: "Invalid User ID" });
    }
    if (!bookId || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ msg: "Invalid Book ID" });
    }

    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ msg: "User not found" });
    const bookExists = await bookModel.findById(bookId);
    if (!bookExists) return res.status(404).json({ success: false, msg: "Book not found" });

    const isBookInCart = userData.cart.some((b) => b.toString() === bookId);
    if (isBookInCart) return res.status(200).json({ msg: "Book is already in cart" });

    userData.cart.push(bookId);
    await userData.save();

    return res.status(200).json({ success: true, msg: "Book added to cart", cart: userData.cart });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "An error occurred", error: error.message });
  }
};

// Remove from Cart
const removeFromCart = async (req, res) => {
  try {
    const bookId = req.params.bookId;
    const userId = req.user.id; // ✅ from JWT

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ msg: "Invalid User ID" });
    }
    if (!bookId || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ msg: "Invalid Book ID" });
    }

    const userData = await userModel.findByIdAndUpdate(
      userId,
      { $pull: { cart: bookId } },
      { new: true }
    );

    if (!userData) return res.status(404).json({ success: false, msg: "User not found" });

    return res.status(200).json({ success: true, msg: "Book removed from cart", cart: userData.cart });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "An error occurred", error: error.message });
  }
};

// Get User Cart
const getUserCart = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ from JWT

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ msg: "Invalid User ID" });
    }

    const userData = await userModel.findById(userId).populate("cart");
    if (!userData) return res.status(404).json({ success: false, msg: "User not found" });

    const cart = [...userData.cart].reverse();
    return res.status(200).json({ success: true, data: cart });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ msg: "An error occurred", error: error.message });
  }
};

export { addToCart, removeFromCart, getUserCart };
