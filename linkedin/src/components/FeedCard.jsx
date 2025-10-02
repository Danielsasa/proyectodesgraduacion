// components/FeedCard.jsx
import React from "react";
import profilePic from "../assets/profile.jpg"; // Foto del autor de la publicación


export default function FeedCard() {
  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200 mb-6">
      {/* Cabecera */}
      <div className="flex items-center p-4 gap-3">
        <img
          className="w-10 h-10 rounded-full"
          src={profilePic}
          alt="Profile"
        />
        <div>
          <h3 className="text-gray-800 font-semibold text-sm">Daniel Santamaría</h3>
          <p className="text-gray-500 text-xs">Frontend Developer · 2h</p>
        </div>
      </div>

      {/* Contenido de la publicación */}
      <div className="px-4 pb-4">
        <p className="text-gray-700 text-sm mb-3">
          Hoy comparto este proyecto en React que estoy desarrollando. ¡Feedback bienvenido!
        </p>
        <img
            src="https://www.shutterstock.com/image-photo/utrecht-netherlands-14-july-2023-260nw-2332537289.jpg" // Imagen de la publicación
          className="w-full h-48 object-cover rounded-lg"
          alt="Post"
        />
      </div>

      {/* Interacciones */}
      <div className="px-4 py-2 border-t border-gray-200 flex justify-between text-gray-500 text-sm">
        <button className="hover:text-blue-600 transition">👍 24</button>
        <button className="hover:text-blue-600 transition">💬 8 comentarios</button>
        <button className="hover:text-blue-600 transition">🔗 Compartir</button>
      </div>
    </div>
  );
}
