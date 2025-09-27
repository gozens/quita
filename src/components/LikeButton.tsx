// src/components/LikeButton.tsx
import React, { useState } from "react";

interface LikeButtonProps {
  initialLikes: number;
}

const LikeButton: React.FC<LikeButtonProps> = ({ initialLikes }) => {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLikeClick = () => {
    if (!isLiked) {
      setLikes(likes + 1);
      setIsLiked(true);
      // Logique pour l'API à ajouter ici
      console.log("Article liké !");
    } else {
      setLikes(likes - 1);
      setIsLiked(false);
      // Logique pour l'API à ajouter ici
      console.log("Like retiré.");
    }
  };

  return (
    <button
      onClick={handleLikeClick}
      className={`flex items-center space-x-2 py-2 px-4 rounded-full transition-all duration-300 ${
        isLiked
          ? "bg-red-500 text-white"
          : "bg-gray-200 text-gray-800 hover:bg-gray-300"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path
          fillRule="evenodd"
          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
          clipRule="evenodd"
        />
      </svg>
      <span className="font-bold">{likes}</span>
    </button>
  );
};

export default LikeButton;
