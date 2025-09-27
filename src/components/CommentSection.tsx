// src/components/CommentSection.tsx
import React, { useState } from "react";
import type { Comment } from "../api/data";

interface CommentSectionProps {
  comments: Comment[];
}

const CommentSection: React.FC<CommentSectionProps> = ({ comments }) => {
  const [newComment, setNewComment] = useState({ pseudo: "", content: "" });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setNewComment({ ...newComment, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Ici, la logique pour soumettre le commentaire à l'API serait ajoutée.
    // Pour l'instant, on se contente de l'afficher en console.
    console.log("Nouveau commentaire à envoyer :", newComment);
    setNewComment({ pseudo: "", content: "" }); // Réinitialise le formulaire
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mt-8">
      <h2 className="text-2xl font-serif text-quita-brown font-bold mb-4">
        Commentaires ({comments.length})
      </h2>

      {/* Affichage des commentaires */}
      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="bg-gray-100 p-4 rounded-lg">
              <p className="font-semibold text-gray-800">{comment.pseudo}</p>
              <p className="text-sm text-gray-600 italic">
                le {new Date(comment.created_at).toLocaleDateString()}
              </p>
              <p className="mt-2 text-gray-700">{comment.content}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500 italic">Soyez le premier à commenter !</p>
        )}
      </div>

      {/* Formulaire pour un nouveau commentaire */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <h3 className="text-xl font-serif text-quita-brown font-bold">
          Laisser un commentaire
        </h3>
        <div>
          <label
            htmlFor="pseudo"
            className="block text-sm font-medium text-gray-700"
          >
            Pseudo
          </label>
          <input
            type="text"
            id="pseudo"
            name="pseudo"
            value={newComment.pseudo}
            onChange={handleInputChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-quita-ochre focus:ring focus:ring-quita-ochre focus:ring-opacity-50"
          />
        </div>
        <div>
          <label
            htmlFor="content"
            className="block text-sm font-medium text-gray-700"
          >
            Votre commentaire
          </label>
          <textarea
            id="content"
            name="content"
            rows={4}
            value={newComment.content}
            onChange={handleInputChange}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-quita-ochre focus:ring focus:ring-quita-ochre focus:ring-opacity-50"
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full py-2 px-4 bg-quita-ochre text-white font-bold rounded-md shadow-sm hover:bg-opacity-90 transition duration-300"
        >
          Envoyer
        </button>
      </form>
    </div>
  );
};

export default CommentSection;
