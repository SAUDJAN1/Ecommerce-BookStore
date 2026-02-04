import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Components/Loader/Loader";
import { FaUser, FaCheck } from "react-icons/fa";
import { Link } from "react-router-dom";

const AllOrders = () => {
  const [allOrders, setAllOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [options, setOptions] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState({});

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.error("No token found. User might not be logged in.");
          setLoading(false);
          return;
        }

        const res = await axios.get("http://localhost:4000/api/v1/get-all-orders", {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        setAllOrders(res.data.data || []);
      } catch (error) {
        console.error("Error fetching orders:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleOptionClick = (i) => {
    setOptions(options === i ? null : i);
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await axios.put(
        `http://localhost:4000/api/v1/update-status/${orderId}`,
        { status: newStatus },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (res.status === 200) {
        setAllOrders((prevOrders) =>
          prevOrders.map((order) =>
            order._id === orderId ? { ...order, status: newStatus } : order
          )
        );
        setOptions(null);
      }
    } catch (error) {
      console.error("Error updating order status:", error.response?.data || error.message);
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!loading && allOrders.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center text-zinc-400 text-xl">
        No order history available.
      </div>
    );
  }

  return (
    <div className="p-4 text-zinc-100 min-h-screen">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8 capitalize">
        All Orders History
      </h1>

      <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex flex-wrap gap-2">
        <div className="w-[3%] text-center">Sr.</div>
        <div className="w-[30%] md:w-[22%] text-center">Books</div>
        <div className="md:w-[45%] w-full hidden md:block">Description</div>
        <div className="w-[30%] md:w-[9%]">Price</div>
        <div className="w-[30%] md:w-[16%]">Status</div>
        <div className="w-[10%] hidden md:block">
          <FaUser />
        </div>
      </div>

      {allOrders.map((items, i) => (
        <div
          key={i}
          className="bg-zinc-800 w-full rounded py-2 px-4 flex flex-wrap gap-2 hover:bg-zinc-900 hover:cursor-pointer transition-all duration-300"
        >
          <div className="w-[3%] text-center">{i + 1}</div>
          <div className="w-[30%] md:w-[22%]">
            {items.book?._id ? (
              <Link
                to={`/view-book-details/${items.book._id}`}
                className="hover:text-blue-300"
              >
                {items.book.title || "No Title Available"}
              </Link>
            ) : (
              <span className="text-red-500">Book Not Available</span>
            )}
          </div>
          <div className="md:w-[45%] w-full hidden md:block">
            {items.book?.desc ? items.book.desc.slice(0, 50) + " ..." : "No description available"}
          </div>
          <div className="w-[30%] md:w-[16%]">
            <button
              className="hover:scale-105 transition-all duration-300"
              onClick={() => handleOptionClick(i)}
            >
              {items.status === "Order Placed" ? (
                <div className="text-yellow-500">{items.status}</div>
              ) : items.status === "Cancelled" ? (
                <div className="bg-red-500 text-white">{items.status}</div>
              ) : (
                <div className="text-green-500">{items.status}</div>
              )}
            </button>

            {options === i && (
              <div className="flex items-center mt-2">
                <select
                  name="status"
                  className="bg-gray-800 text-white border-gray-700"
                  value={selectedStatus[items._id] || items.status}
                  onChange={(e) =>
                    setSelectedStatus((prev) => ({ ...prev, [items._id]: e.target.value }))
                  }
                >
                  {["Order Placed", "Delivered", "Out for Delivery", "Cancelled"].map(
                    (option, j) => (
                      <option value={option} key={j}>
                        {option}
                      </option>
                    )
                  )}
                </select>
                <button
                  className="text-green-500 hover:text-pink-600 mx-2"
                  onClick={() =>
                    updateOrderStatus(items._id, selectedStatus[items._id] || items.status)
                  }
                >
                  <FaCheck />
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default AllOrders;
