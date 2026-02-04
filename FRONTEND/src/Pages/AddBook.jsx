import axios from "axios";
import React, { useState } from "react";

const AddBook = () => {
  const [bookData, setBookData] = useState({
    url: "",
    title: "",
    author: "",
    language: "",
    price: "",
    desc: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields
    if (
      !bookData.url ||
      !bookData.title ||
      !bookData.author ||
      !bookData.language ||
      !bookData.price ||
      !bookData.desc
    ) {
      return alert("All fields are required!");
    }

    try {
      const token = localStorage.getItem("token");
      if (!token) return alert("You are not authorized. Please login.");

      const res = await axios.post(
        "http://localhost:4000/api/v1/add-book",
        bookData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(res.data.msg);

      // Reset form
      setBookData({
        url: "",
        title: "",
        author: "",
        language: "",
        price: "",
        desc: "",
      });
    } catch (error) {
      console.error("Error occurred:", error.response?.data || error.message);
      alert(error.response?.data?.msg || "Failed to add book");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-900 p-4">
      <div className="w-full max-w-2xl bg-zinc-800 rounded-3xl shadow-lg p-6 md:p-10">
        <h1 className="text-3xl md:text-4xl font-bold text-yellow-400 text-center mb-6">
          Add New Book
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Image URL */}
          <div>
            <label className="text-zinc-300 font-medium mb-1 block">Image URL</label>
            <input
              type="text"
              name="url"
              value={bookData.url}
              onChange={handleChange}
              placeholder="Enter image URL"
              className="w-full p-3 rounded-lg bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
          </div>

          {/* Title */}
          <div>
            <label className="text-zinc-300 font-medium mb-1 block">Title</label>
            <input
              type="text"
              name="title"
              value={bookData.title}
              onChange={handleChange}
              placeholder="Enter book title"
              className="w-full p-3 rounded-lg bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
          </div>

          {/* Author */}
          <div>
            <label className="text-zinc-300 font-medium mb-1 block">Author</label>
            <input
              type="text"
              name="author"
              value={bookData.author}
              onChange={handleChange}
              placeholder="Enter author name"
              className="w-full p-3 rounded-lg bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
          </div>

          {/* Language & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-zinc-300 font-medium mb-1 block">Language</label>
              <input
                type="text"
                name="language"
                value={bookData.language}
                onChange={handleChange}
                placeholder="Enter language"
                className="w-full p-3 rounded-lg bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              />
            </div>
            <div>
              <label className="text-zinc-300 font-medium mb-1 block">Price</label>
              <input
                type="number"
                name="price"
                value={bookData.price}
                onChange={handleChange}
                placeholder="Enter price"
                className="w-full p-3 rounded-lg bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="text-zinc-300 font-medium mb-1 block">Description</label>
            <textarea
              name="desc"
              value={bookData.desc}
              onChange={handleChange}
              placeholder="Enter book description"
              rows="4"
              className="w-full p-3 rounded-lg bg-zinc-700 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-zinc-900 font-bold py-3 rounded-lg transition-all duration-300 mt-2"
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
