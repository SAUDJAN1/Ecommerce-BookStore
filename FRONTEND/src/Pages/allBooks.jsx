import React, { useState, useEffect } from "react";
import axios from "axios";
import BookCard from "../Components/BookCard/BookCard.jsx";
import Loader from "../Components/Loader/Loader";

const AllBooks = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const fetchBooks = async () => {
    try {
      const token = localStorage.getItem("token");

      const config = token
        ? {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        : {}; // 👈 no headers if not logged in

      const res = await axios.get(
        "http://localhost:4000/api/v1/get-all-books",
        config
      );

      setData(res.data.data);
    } catch (error) {
      console.error(
        "Error fetching books:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  fetchBooks();
}, []);


  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-900 z-50">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-900 text-white px-4 md:px-12 py-8 flex flex-col">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-yellow-300 capitalize text-center md:text-left">
        All Books
      </h1>

      {/* Books Grid */}
      {data.length === 0 ? (
        <div className="flex flex-1 items-center justify-center mt-12 text-gray-400 text-xl">
          No books available
        </div>
      ) : (
        <div className="mt-8 flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((book, i) => (
            <BookCard key={i} bookData={book} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllBooks;
