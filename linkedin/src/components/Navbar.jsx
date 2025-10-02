// components/Navbar.jsx
import React, { useState, useEffect } from "react";
import { 
  FaHome, FaUsers, FaBriefcase, FaBell, FaCommentDots, FaMoon, FaSun 
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";   // ✅ importar navegación
import profilePic from "../assets/profile.jpg";

const menuItems = [
  { name: "Inicio", icon: FaHome },
  { name: "Mi red", icon: FaUsers },
  { name: "Empleos", icon: FaBriefcase },
  { name: "Mensajes", icon: FaCommentDots },
  { name: "Notificaciones", icon: FaBell, badge: 7, tooltip: "7 nuevas notificaciones" },
];

export default function Navbar() {
  const [active, setActive] = useState("Inicio");
  const [darkMode, setDarkMode] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const navigate = useNavigate();   // ✅ hook de react-router

  // Dark/Light mode persistente
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // ✅ función logout
  const handleLogout = () => {
    localStorage.removeItem("auth");  // quitar autenticación
    navigate("/");                    // redirigir a Login
  };

  return (
    <div className="flex items-center justify-between px-6 py-2 border-b border-gray-200 bg-white dark:bg-gray-900 dark:border-gray-700 relative">
      
      {/* Barra de búsqueda */}
      <div className="w-72">
        <input
          type="text"
          placeholder="Buscar"
          className="w-full px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-gray-400 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200 transition"
        />
      </div>

      {/* Menú */}
      <div className="flex items-center gap-8 relative">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.name}
              onClick={() => setActive(item.name)}
              className={`relative flex flex-col items-center cursor-pointer transition-all duration-300 ${
                active === item.name
                  ? "text-black dark:text-white border-b-2 border-black dark:border-white"
                  : "text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white border-b-2 border-transparent"
              }`}
            >
              <Icon size={20} className="transition-transform duration-200 hover:scale-110" />
              <span className="text-xs">{item.name}</span>

              {item.badge && (
                <span className="absolute top-0 right-2 bg-red-600 text-white text-[10px] px-1 rounded-full animate-pulse">
                  {item.badge}
                </span>
              )}
            </div>
          );
        })}

        {/* Perfil */}
        <div
          onMouseEnter={() => setShowProfileDropdown(true)}
          onMouseLeave={() => setShowProfileDropdown(false)}
          className={`flex flex-col items-center cursor-pointer transition-all duration-300 ${
            active === "Yo"
              ? "text-black dark:text-white border-b-2 border-black dark:border-white"
              : "text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white border-b-2 border-transparent"
          } relative`}
        >
          <img
            src={profilePic}
            alt="Perfil"
            className={`w-6 h-6 rounded-full transition-all duration-300 ${
              active === "Yo" ? "ring-2 ring-blue-500" : ""
            }`}
          />
          <span className="text-xs">Yo</span>

          {/* Dropdown */}
          {showProfileDropdown && (
            <div className="absolute top-10 right-0 bg-white dark:bg-gray-800 shadow-lg rounded-lg py-2 w-48 z-50 transition-transform transform scale-95 animate-fade-in">
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition rounded">
                Mi perfil
              </button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition rounded">
                Configuración
              </button>
              <button 
                onClick={handleLogout}   // ✅ aquí conectamos logout
                className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition rounded"
              >
                Cerrar sesión
              </button>
            </div>
          )}
        </div>

        {/* Switch Dark/Light */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition"
        >
          {darkMode ? (
            <FaSun className="text-yellow-400 transition-transform duration-500 rotate-0 hover:rotate-12" />
          ) : (
            <FaMoon className="text-gray-600 transition-transform duration-500 rotate-0 hover:-rotate-12" />
          )}
        </button>
      </div>
    </div>
  );
}
