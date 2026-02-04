import mongoose from "mongoose";
import orderModel from "../Models/order.js";
import userModel from "../Models/user.js";
import bookModel from "../Models/book.js";

// Order place
const orderPlace = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { order } = req.body;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, msg: "Invalid User ID" });
    }
    if (!order || !Array.isArray(order) || order.length === 0) {
      return res.status(400).json({ success: false, msg: "Order must be a non-empty array" });
    }

    for (const orderData of order) {
      const bookId = orderData._id;
      if (!bookId || !mongoose.Types.ObjectId.isValid(bookId)) {
        return res.status(400).json({ success: false, msg: "Invalid book id in order" });
      }

      const bookExists = await bookModel.findById(bookId);
      if (!bookExists) return res.status(404).json({ success: false, msg: "Book not found" });

      const newOrder = new orderModel({ user: userId, book: bookId });
      const orderDataFromDb = await newOrder.save();

      // Saving order in userModel and clearing cart
      await userModel.findByIdAndUpdate(userId, {
        $push: { orders: orderDataFromDb._id },
        $pull: { cart: bookId },
      });
    }

    return res.status(200).json({ success: true, msg: "Order Placed Successfully" });
  } catch (error) {
    console.error("Error placing order:", error);
    res.status(500).json({ success: false, msg: "An Error Occurred", error: error.message });
  }
};

// Get orders history
const getOrderHistory = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ success: false, msg: "Invalid User ID" });
    }

    const userData = await userModel.findById(userId).populate({
      path: "orders",
      populate: { path: "book" },
    });

    if (!userData) {
      return res.status(404).json({ success: false, msg: "User not found" });
    }

    const ordersData = userData.orders.reverse();
    return res.status(200).json({ success: true, data: ordersData });
  } catch (error) {
    console.error("Error fetching order history:", error);
    res.status(500).json({ success: false, msg: "An Error Occurred", error: error.message });
  }
};

// Get all orders
const getAllOrders = async (req, res) => {
  try {
    const ordersData = await orderModel
      .find()
      .populate({ path: "book" })
      .populate({ path: "user" })
      .sort({ createdAt: -1 });

    return res.status(200).json({ success: true, data: ordersData });
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ success: false, msg: "An Error Occurred" });
  }
};

// Update status by admin
const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!id || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ success: false, msg: "Invalid Order ID" });
    }
    if (!status) {
      return res.status(400).json({ success: false, msg: "Status is required" });
    }

    // Optionally validate status against allowed values
    const allowed = ["Order Placed", "Delivered", "Out for Delivery", "Cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, msg: "Invalid status value" });
    }

    const updated = await orderModel.findByIdAndUpdate(id, { status }, { new: true });
    if (!updated) return res.status(404).json({ success: false, msg: "Order not found" });

    return res.status(200).json({ success: true, msg: "Status Updated Successfully", data: updated });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ success: false, msg: "An Error Occurred", error: error.message });
  }
};

export { orderPlace, getOrderHistory, getAllOrders, updateStatus };
