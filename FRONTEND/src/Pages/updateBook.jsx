import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateBook = () => {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const navigate = useNavigate();

  const [bookData, setBookData] = useState({
    url: "",
    title: "",
    author: "",
    language: "",
    price: "",
    desc: "",
  });

  const headers = {
    id: localStorage.getItem("id"),
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (
        !bookData.url ||
        !bookData.title ||
        !bookData.author ||
        !bookData.language ||
        !bookData.price ||
        !bookData.desc
      ) {
        alert("All fields are required");
        return;
      }

      const res = await axios.put(
        `http://localhost:4000/api/v1/update-book/${id}`,
        bookData,
        { headers }
      );

      alert(res.data.msg);
      navigate("/all-books");
    } catch (error) {
      console.error("Error occurred:", error);
      alert("Failed to update book. Check console for details.");
    }
  };

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(
          `http://localhost:4000/api/v1/get-book-by-id/${id}`,
          { headers }
        );
        setBookData(res.data.data);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        alert("Failed to fetch book data. Please login or try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) {
    return <p className="text-center text-zinc-400 mt-20">Loading book data...</p>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-gradient-to-tr from-indigo-800 via-purple-800 to-indigo-900 p-8 rounded-3xl shadow-2xl border border-purple-600">
        <h1 className="text-4xl font-bold mb-8 text-center text-purple-200 drop-shadow-lg">
          Update Book
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image URL */}
          <div>
            <label htmlFor="url" className="block text-purple-200 mb-2 font-medium">
              Image URL
            </label>
            <input
              type="text"
              id="url"
              name="url"
              value={bookData.url}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-purple-900 text-purple-100 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Enter image URL"
            />
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className="block text-purple-200 mb-2 font-medium">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={bookData.title}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-purple-900 text-purple-100 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Enter book title"
            />
          </div>

          {/* Author */}
          <div>
            <label htmlFor="author" className="block text-purple-200 mb-2 font-medium">
              Author
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={bookData.author}
              onChange={handleChange}
              className="w-full p-3 rounded-lg bg-purple-900 text-purple-100 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Enter author name"
            />
          </div>

          {/* Language & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="language" className="block text-purple-200 mb-2 font-medium">
                Language
              </label>
              <input
                type="text"
                id="language"
                name="language"
                value={bookData.language}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-purple-900 text-purple-100 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="Enter book language"
              />
            </div>

            <div>
              <label htmlFor="price" className="block text-purple-200 mb-2 font-medium">
                Price
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={bookData.price}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-purple-900 text-purple-100 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
                placeholder="Enter book price"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="desc" className="block text-purple-200 mb-2 font-medium">
              Description
            </label>
            <textarea
              id="desc"
              name="desc"
              value={bookData.desc}
              onChange={handleChange}
              rows="5"
              className="w-full p-3 rounded-lg bg-purple-900 text-purple-100 border border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all"
              placeholder="Enter book description"
            ></textarea>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Update Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateBook;
