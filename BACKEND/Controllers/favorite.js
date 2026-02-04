import mongoose from "mongoose";
import userModel from "../Models/user.js";
import bookModel from "../Models/book.js";

const addToFavorite = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { bookId } = req.body;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, msg: "Invalid User ID" });
    }
    if (!bookId || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ success: false, msg: "Invalid Book ID" });
    }

    const bookExists = await bookModel.findById(bookId);
    if (!bookExists) return res.status(404).json({ success: false, msg: "Book not found" });

    const userData = await userModel.findById(userId);
    if (!userData) return res.status(404).json({ success: false, msg: "User not found" });

    const isBookFavorite = userData.favourites.some((b) => b.toString() === bookId);
    if (isBookFavorite) {
      return res.status(200).json({ success: true, msg: "Book is already in favorites" });
    }

    await userModel.findByIdAndUpdate(userId, { $addToSet: { favourites: bookId } });
    const updated = await userModel.findById(userId).populate("favourites");
    return res.status(200).json({ success: true, msg: "Book added to favorites", data: updated.favourites });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Internal Server Error", error: error.message });
  }
};

const removeFromFavorite = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { bookId } = req.params;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, msg: "Invalid User ID" });
    }
    if (!bookId || !mongoose.Types.ObjectId.isValid(bookId)) {
      return res.status(400).json({ success: false, msg: "Invalid Book ID" });
    }

    const userData = await userModel.findByIdAndUpdate(
      userId,
      { $pull: { favourites: bookId } },
      { new: true }
    ).populate("favourites");

    if (!userData) return res.status(404).json({ success: false, msg: "User not found" });

    return res.status(200).json({ success: true, msg: "Book removed from favorites", data: userData.favourites });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Internal Server Error", error: error.message });
  }
};

const getFavoriteBooks = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, msg: "Invalid User ID" });
    }

    const userData = await userModel.findById(userId).populate("favourites");
    if (!userData) return res.status(404).json({ success: false, msg: "User not found" });

    const favoriteBooks = userData.favourites;
    return res.status(200).json({ success: true, data: favoriteBooks });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, msg: "Internal Server Error", error: error.message });
  }
};

export { addToFavorite, removeFromFavorite, getFavoriteBooks };
