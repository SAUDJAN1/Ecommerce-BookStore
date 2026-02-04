import React, { useEffect, useState } from "react";
import BookCard from "../BookCard/BookCard";
import { CiStar } from "react-icons/ci";
import axios from "axios";

const Favorites = () => {
  const [favorite, setFavorite] = useState([]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/v1/get-favorite-books",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              id: localStorage.getItem("id"),
            },
          }
        );
        setFavorite(res.data.data || []);
      } catch (error) {
        console.error("Error fetching favorite books:", error);
      }
    };

    fetchFavorites();
  }, []); // ✅ run only once

  if (!favorite || favorite.length === 0) {
    return (
      <div className="text-5xl font-semibold text-zinc-500 h-screen flex flex-col justify-center items-center">
        No Favorite Books Added
        <CiStar className="mx-2 text-8xl" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-4 gap-4">
      {favorite.map((book, i) => (
        <BookCard key={i} bookData={book} favorite={true} />
      ))}
    </div>
  );
};

export default Favorites;
