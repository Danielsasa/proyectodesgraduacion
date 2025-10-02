import React from "react";
import profilePic from "../assets/profile.jpg"; // tu imagen de perfil
import companyIcon from "../assets/icon.png"; // icono de la empresa

export default function LinkedInCard() {
  return (
    <div className="max-w-sm mx-auto bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
      {/* Cabecera con foto y datos */}
      <div className="flex items-center p-6 gap-4">
        <img
          className="w-16 h-16 rounded-full border-2 border-blue-500"
          src={profilePic}
          alt="Profile"
        />
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Daniel Santamaria</h2>
          <div className="flex items-center gap-2">
  <img 
    src={companyIcon} 
    alt="Empresa" 
    className="w-10 h-10 object-contain"
  />
  <p className="text-gray-500 text-sm">Frontend Developer</p>
</div>
          <p className="text-gray-400 text-xs">Mexico City, Mexico</p>
        </div>
      </div>

      {/* Bio o descripción */}
      <div className="px-6 pb-4">
        <p className="text-gray-600 text-sm">
          Prueba de desarrollo 
        </p>
      </div>

      {/* Botones de interacción */}
      <div className="px-6 pb-6 flex gap-3">
        <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition">
          Seguir
        </button>
        <button className="flex-1 border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-100 transition">
          Mensaje
        </button>
      </div>
    </div>
  );
}