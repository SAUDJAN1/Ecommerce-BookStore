import bookModel from "../Models/book.js";
import mongoose from "mongoose";

/**
 * =========================
 * ADD BOOK (Admin Only)
 * =========================
 */
const addBook = async (req, res) => {
  try {
    const { url, title, author, price, desc, language } = req.body;

    // Validate required fields
    if (!url || !title || !author || !price || !desc || !language) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }

    const newBook = await bookModel.create({
      url,
      title,
      author,
      price,
      desc,
      language,
    });

    return res.status(201).json({
      success: true,
      msg: "Book Added Successfully",
      data: newBook,
    });
  } catch (error) {
    console.error("Add Book Error:", error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * UPDATE BOOK (Admin Only)
 * =========================
 */
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    const { url, title, author, price, desc, language } = req.body;

    // Validate book ID
    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, msg: "Invalid Book ID" });
    }

    // Validate required fields
    if (!url || !title || !author || price === undefined || !desc || !language) {
      return res.status(400).json({ success: false, msg: "All fields are required" });
    }

    // Coerce and validate price
    const priceNum = parseFloat(price);
    if (Number.isNaN(priceNum) || priceNum <= 0) {
      return res.status(400).json({ success: false, msg: "Price must be a positive number" });
    }

    const updatedBook = await bookModel.findByIdAndUpdate(
      id,
      { url, title, author, price: priceNum, desc, language },
      { new: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ success: false, msg: "Book not found" });
    }

    return res.status(200).json({
      success: true,
      msg: "Book Updated Successfully",
      data: updatedBook,
    });
  } catch (error) {
    console.error("Update Book Error:", error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * DELETE BOOK (Admin Only)
 * =========================
 */
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, msg: "Invalid Book ID" });
    }

    const deletedBook = await bookModel.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({ success: false, msg: "Book not found" });
    }

    return res.status(200).json({
      success: true,
      msg: "Book Deleted Successfully",
    });
  } catch (error) {
    console.error("Delete Book Error:", error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * GET ALL BOOKS
 * =========================
 * Public route (no token required)
 */
const getAllBooks = async (req, res) => {
  try {
    const books = await bookModel.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: books });
  } catch (error) {
    console.error("Get All Books Error:", error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * GET RECENT BOOKS
 * =========================
 */
const getRecentBooks = async (req, res) => {
  try {
    const books = await bookModel.find().sort({ createdAt: -1 }).limit(4);
    return res.status(200).json({ success: true, data: books });
  } catch (error) {
    console.error("Get Recent Books Error:", error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

/**
 * =========================
 * GET BOOK BY ID
 * =========================
 */
const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, msg: "Invalid Book ID" });
    }

    const book = await bookModel.findById(id);

    if (!book) {
      return res.status(404).json({ success: false, msg: "Book not found" });
    }

    return res.status(200).json({ success: true, data: book });
  } catch (error) {
    console.error("Get Book By ID Error:", error);
    return res.status(500).json({
      success: false,
      msg: "Internal Server Error",
      error: error.message,
    });
  }
};

export {
  addBook,
  updateBook,
  deleteBook,
  getAllBooks,
  getRecentBooks,
  getBookById,
};
