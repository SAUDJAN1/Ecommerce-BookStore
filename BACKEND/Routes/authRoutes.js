import express from "express";
const Routing = express.Router();

import {
  signUp,
  signIn,
  getUserInformation,
  updateAddress,
} from "../Controllers/authController.js";

import {
  addBook,
  updateBook,
  deleteBook,
  getAllBooks,
  getRecentBooks,
  getBookById,
} from "../Controllers/book.js";

import { RequiredSignIn, isAdmin } from "../Middleware/authMiddlewares.js";

import {
  addToFavorite,
  getFavoriteBooks,
  removeFromFavorite,
} from "../Controllers/favorite.js";

import {
  addToCart,
  removeFromCart,
  getUserCart,
} from "../Controllers/cart.js";

import {
  orderPlace,
  getOrderHistory,
  getAllOrders,
  updateStatus,
} from "../Controllers/order.js";

// ================= AUTH =================
Routing.post("/signup", signUp);
Routing.post("/signin", signIn);
Routing.get("/get-user-information", RequiredSignIn, getUserInformation);
Routing.put("/update-address", RequiredSignIn, updateAddress);

// ================= BOOKS (PUBLIC) =================
Routing.get("/get-all-books", getAllBooks);
Routing.get("/get-recent-books", getRecentBooks);
Routing.get("/get-book-by-id/:id", getBookById);

// ================= BOOKS (ADMIN) =================
Routing.post("/add-book", RequiredSignIn, isAdmin, addBook);
Routing.put("/update-book/:id", RequiredSignIn, isAdmin, updateBook);
Routing.delete("/delete-book/:id", RequiredSignIn, isAdmin, deleteBook);

// ================= FAVORITES =================
Routing.put("/add-book-to-favorite", RequiredSignIn, addToFavorite);
Routing.delete("/delete-book-from-favorite/:bookId", RequiredSignIn, removeFromFavorite);
Routing.get("/get-favorite-books", RequiredSignIn, getFavoriteBooks);

// ================= CART =================
Routing.put("/add-to-cart", RequiredSignIn, addToCart);
Routing.put("/remove-from-cart/:bookId", RequiredSignIn, removeFromCart);
Routing.get("/get-user-cart", RequiredSignIn, getUserCart);

// ================= ORDERS =================
Routing.post("/place-order", RequiredSignIn, orderPlace);
Routing.get("/get-order-history", RequiredSignIn, getOrderHistory);
Routing.get("/get-all-orders", RequiredSignIn, isAdmin, getAllOrders);
Routing.put("/update-status/:id", RequiredSignIn, isAdmin, updateStatus);

export default Routing;
