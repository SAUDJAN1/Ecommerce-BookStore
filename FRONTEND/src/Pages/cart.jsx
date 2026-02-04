import React, { useEffect, useState } from "react";
import { AiFillDelete } from "react-icons/ai";
import emptyCart from "../assets/Images/emptyCart.png";
import Loader from "../Components/Loader/Loader";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  // ================= TOKEN =================
  const token = localStorage.getItem("token");

  // Redirect if not logged in
  useEffect(() => {
    if (!token) navigate("/signin");
  }, [token, navigate]);

  // ================= HEADERS =================
  const headers = {
    Authorization: `Bearer ${token}`, // ✅ Correct format
  };

  // ================= FETCH CART =================
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:4000/api/v1/get-user-cart",
        { headers }
      );
      setCart(res.data.data || []);
    } catch (error) {
      console.error(
        "Error fetching cart:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // ================= CALCULATE TOTAL =================
  useEffect(() => {
    const amount = cart.reduce((sum, item) => sum + item.price, 0);
    setTotal(amount);
  }, [cart]);

  // ================= DELETE ITEM =================
  const deleteItem = async (bookId) => {
    try {
      const res = await axios.put(
        `http://localhost:4000/api/v1/remove-from-cart/${bookId}`,
        {},
        { headers }
      );
      alert(res.data.msg);
      fetchCart();
    } catch (error) {
      alert(error.response?.data?.msg || "Failed to remove item");
    }
  };

  // ================= PLACE ORDER =================
  const placeOrder = async () => {
    if (cart.length === 0) return alert("Cart is empty");
    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/place-order",
        { order: cart },
        { headers }
      );
      alert(res.data.msg);
      fetchCart(); // optional: clear cart visually
      navigate("/profile/orderHistory");
    } catch (error) {
      alert(error.response?.data?.msg || "Order failed");
    }
  };

  // ================= RENDER =================
  if (loading)
    return (
      <div className="h-screen flex items-center justify-center bg-zinc-900">
        <Loader />
      </div>
    );

  if (cart.length === 0)
    return (
      <div className="h-screen bg-zinc-900 flex flex-col items-center justify-center">
        <h1 className="text-5xl font-semibold text-zinc-400">Empty Cart</h1>
        <img src={emptyCart} alt="Empty Cart" className="h-[50vh]" />
      </div>
    );

  return (
    <div className="bg-zinc-900 min-h-screen p-4">
      <h1 className="text-5xl font-semibold text-zinc-500 mb-8 capitalize">
        Your Cart
      </h1>

      {cart.map((item) => (
        <div
          key={item._id}
          className="w-full my-4 rounded flex flex-col md:flex-row p-4 bg-zinc-800 justify-between items-center"
        >
          <img
            src={item.url}
            alt={item.title}
            className="h-[20vh] md:h-[10vh] object-cover"
          />
          <div className="w-full md:w-auto px-4">
            <h1 className="text-2xl text-zinc-100 font-semibold text-center md:text-left mt-2 md:mt-0">
              {item.title}
            </h1>
            <p className="text-normal text-zinc-300 mt-2 hidden lg:block">
              {item.desc.slice(0, 100)}
            </p>
            <p className="text-normal text-zinc-300 mt-2 hidden md:block lg:hidden">
              {item.desc.slice(0, 65)}
            </p>
            <p className="text-normal text-zinc-300 mt-2 block md:hidden">
              {item.desc.slice(0, 100)}
            </p>
          </div>
          <div className="flex mt-4 w-full md:w-auto items-center justify-between">
            <h2 className="text-zinc-100 text-3xl font-semibold flex">
              $ {item.price}
            </h2>
            <button
              onClick={() => deleteItem(item._id)}
              className="bg-red-100 text-red-700 border border-red-700 rounded p-2 ms-12 hover:bg-red-200 transition"
            >
              <AiFillDelete />
            </button>
          </div>
        </div>
      ))}

      <div className="mt-4 w-full flex items-center justify-end">
        <div className="p-4 bg-zinc-800 rounded w-full md:w-1/3">
          <h1 className="text-3xl text-zinc-200 font-semibold capitalize">
            Total Amount
          </h1>
          <div className="mt-3 flex items-center justify-between text-xl text-zinc-200">
            <h2>
              {cart.length} books{" "}
              <span className="font-semibold text-xl text-blue-600">
                ${total}
              </span>
            </h2>
          </div>
          <button
            onClick={placeOrder}
            className="mt-3 w-full bg-zinc-100 rounded px-4 py-2 font-semibold hover:bg-white transition"
          >
            Place Your Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
