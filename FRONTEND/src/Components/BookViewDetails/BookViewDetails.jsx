import React, { useState, useEffect } from "react";
import Loader from "../Loader/Loader";
import { GrLanguage } from "react-icons/gr";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";

const BookViewDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  // =========================
  // FETCH BOOK DETAILS
  // =========================
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          `http://localhost:4000/api/v1/get-book-by-id/${id}`,
          token
            ? { headers: { Authorization: `Bearer ${token}` } }
            : {}
        );

        setData(res.data.data);
      } catch (error) {
        console.error("Failed to fetch book:", error.response?.data || error);
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  // =========================
  // ADD TO FAVORITES
  // =========================
  const handleFavorite = async () => {
    if (!isLoggedIn) return alert("Please login first");

    try {
      const res = await fetch("http://localhost:4000/api/v1/add-book-to-favorite", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ bookId: id }),
      });

      const result = await res.json();
      alert(result.msg);
    } catch (error) {
      console.error(error);
      alert("Failed to add to favorites");
    }
  };

  // =========================
  // ADD TO CART
  // =========================
  const handleCart = async () => {
    if (!isLoggedIn) return alert("Please login first");

    try {
      const res = await fetch("http://localhost:4000/api/v1/add-to-cart", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ bookId: id }),
      });

      const result = await res.json();
      alert(result.msg);
    } catch (error) {
      console.error(error);
      alert("Failed to add to cart");
    }
  };

  // =========================
  // DELETE BOOK (ADMIN)
  // =========================
  const deleteBook = async () => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      const res = await axios.delete(`http://localhost:4000/api/v1/delete-book/${id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });

      alert(res.data.msg);
      navigate("/all-books");
    } catch (error) {
      console.error(error);
      alert("Failed to delete book");
    }
  };

  // =========================
  // UI STATES
  // =========================
  if (loading) {
    return (
      <div className="h-screen bg-zinc-900 flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-screen bg-zinc-900 flex items-center justify-center text-white">
        Book not found
      </div>
    );
  }

  // =========================
  // RENDER
  // =========================
  return (
    <div className="px-4 md:px-12 py-8 bg-zinc-900 flex gap-8 flex-col md:flex-row">
      {/* IMAGE + ACTIONS */}
      <div className="bg-zinc-800 rounded-2xl px-4 py-12 w-full md:w-1/2 flex gap-6 relative">
        <img
          src={data.url || "https://via.placeholder.com/400x600"}
          alt={data.title}
          className="h-[75vh] rounded-2xl object-cover"
        />

        {/* USER ACTIONS */}
        {isLoggedIn && role === "user" && (
          <div className="absolute top-4 right-4 flex flex-col gap-4">
            <button
              onClick={handleFavorite}
              className="bg-white p-3 rounded-full text-red-500 text-2xl hover:scale-110 transition"
            >
              <FaHeart />
            </button>

            <button
              onClick={handleCart}
              className="bg-white p-3 rounded-full text-blue-500 text-2xl hover:scale-110 transition"
            >
              <FaShoppingCart />
            </button>
          </div>
        )}

        {/* ADMIN ACTIONS */}
        {isLoggedIn && role === "admin" && (
          <div className="absolute top-4 right-4 flex flex-col gap-4">
            <Link
              to={`/update-book/${id}`}
              className="bg-white p-3 rounded-full text-red-500 text-2xl hover:scale-110 transition"
            >
              <FaEdit />
            </Link>

            <button
              onClick={deleteBook}
              className="bg-white p-3 rounded-full text-blue-500 text-2xl hover:scale-110 transition"
            >
              <MdDelete />
            </button>
          </div>
        )}
      </div>

      {/* DETAILS */}
      <div className="w-full md:w-1/2 text-zinc-300">
        <h1 className="text-4xl font-semibold">{data.title}</h1>
        <p className="text-zinc-400 mt-2">by {data.author}</p>

        <p className="mt-4 text-zinc-400 text-lg">{data.desc}</p>

        <p className="mt-4 flex items-center gap-2">
          <GrLanguage /> {data.language}
        </p>

        <p className="mt-6 text-3xl font-bold text-white">${data.price}</p>
      </div>
    </div>
  );
};

export default BookViewDetails;
