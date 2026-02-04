import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";
import { Link } from "react-router-dom";
import NoOrderHistory from "../../assets/Images/NoOrderHistory.png";

const UserOrderHistory = () => {
  const [orderHistory, setOrderHistory] = useState(null); // null = loading
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrderHistory = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/v1/get-order-history",
          {
            headers: {
              id: localStorage.getItem("id"),
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        setOrderHistory(res.data.data || []);
      } catch (err) {
        console.error("Error fetching order history:", err);
        setError("Failed to load order history");
        setOrderHistory([]);
      }
    };

    fetchOrderHistory();
  }, []);

  // Loading state
  if (orderHistory === null) {
    return (
      <div className="flex items-center justify-center h-[80vh]">
        <Loader />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex items-center justify-center h-[80vh] text-red-500 text-xl">
        {error}
      </div>
    );
  }

  // Empty state
  if (orderHistory.length === 0) {
    return (
      <div className="h-[80vh] p-4 flex flex-col items-center justify-center text-zinc-100">
        <h1 className="text-5xl font-semibold text-zinc-500 mb-8 capitalize">
          No Order History
        </h1>
        <img src={NoOrderHistory} alt="NoOrderHistoryLogo" />
      </div>
    );
  }

  // Orders present
  return (
    <div className="h-[100%] p-4 md:p-8 text-zinc-100">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8 capitalize">
        Your Order History
      </h1>

      {/* Table Header */}
      <div className="bg-zinc-800 w-full rounded py-2 px-4 flex gap-2 font-semibold">
        <div className="w-[3%] text-center">Sr.</div>
        <div className="w-[22%] text-center">Books</div>
        <div className="w-[45%]">Description</div>
        <div className="w-[10%]">Price</div>
        <div className="w-[20%]">Status</div>
      </div>

      {/* Orders */}
      {orderHistory.map((order, i) => (
        <div
          className="bg-zinc-800 w-full flex flex-row rounded py-2 px-4 gap-4 hover:bg-zinc-900 hover:cursor-pointer"
          key={order._id}
        >
          <div className="w-[3%] text-center">{i + 1}</div>

          <div className="w-[22%]">
            {order.book ? (
              <Link
                to={`/view-book-details/${order.book._id}`}
                className="hover:text-blue-300"
              >
                {order.book.title}
              </Link>
            ) : (
              <span className="text-gray-500">Book info unavailable</span>
            )}
          </div>

          <div className="w-[45%]">
            {order.book ? (
              <span>{order.book.desc.slice(0, 50)}...</span>
            ) : (
              <span className="text-gray-500">Description unavailable</span>
            )}
          </div>

          <div className="w-[10%]">
            {order.book ? (
              <span>{order.book.price}</span>
            ) : (
              <span className="text-gray-500">Price unavailable</span>
            )}
          </div>

          <div className="w-[20%]">
            <span
              className={`font-semibold ${
                order.status === "Order Placed"
                  ? "text-yellow-500"
                  : order.status === "Cancelled"
                  ? "text-red-500"
                  : "text-green-500"
              }`}
            >
              {order.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserOrderHistory;
