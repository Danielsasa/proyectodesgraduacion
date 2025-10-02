// components/Footer.jsx
import React from "react";
import { FaInfoCircle, FaLock, FaBullhorn, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-6 text-sm text-gray-600 dark:text-gray-400">
        
        {/* Información */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Información</h4>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaInfoCircle className="text-gray-500 dark:text-gray-400" /> Acerca de
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaInfoCircle className="text-gray-500 dark:text-gray-400" /> Centro de ayuda
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaInfoCircle className="text-gray-500 dark:text-gray-400" /> Accesibilidad
          </a>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Legal</h4>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaLock className="text-gray-500 dark:text-gray-400" /> Privacidad
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaLock className="text-gray-500 dark:text-gray-400" /> Condiciones
          </a>
        </div>

        {/* Servicios */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Servicios</h4>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaBullhorn className="text-gray-500 dark:text-gray-400" /> Publicidad
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaBullhorn className="text-gray-500 dark:text-gray-400" /> Servicios
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaBullhorn className="text-gray-500 dark:text-gray-400" /> Más
          </a>
        </div>

        {/* Contacto */}
        <div className="flex flex-col gap-2">
          <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Contacto</h4>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaEnvelope className="text-gray-500 dark:text-gray-400" /> Blog
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaEnvelope className="text-gray-500 dark:text-gray-400" /> Prensa
          </a>
          <a href="#" className="flex items-center gap-2 px-2 py-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition">
            <FaEnvelope className="text-gray-500 dark:text-gray-400" /> Trabaja con nosotros
          </a>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 dark:text-gray-400 py-4 border-t border-gray-200 dark:border-gray-700">
        © {new Date().getFullYear()} MiRed
      </div>
    </footer>
  );
}
