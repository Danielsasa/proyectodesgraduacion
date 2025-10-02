import React, { useContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import Login from "./pages/Login.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import { AuthContext } from "./context/AuthContext.jsx";

function Layout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        {/* Login sin Layout */}
        <Route path="/" element={<Login />} />

        {/* Rutas protegidas */}
        <Route
          path="/home"
          element={user ? <Layout><Home /></Layout> : <Login />}
        />
        <Route
          path="/profile"
          element={user ? <Layout><Profile /></Layout> : <Login />}
        />
      </Routes>
    </BrowserRouter>
  );
} 

// Asegúrate de que las rutas y componentes estén correctamente importados y utilizados.
// También verifica que el contexto de autenticación esté funcionando correctamente.
// Este código asume que tienes un sistema de autenticación básico implementado en AuthContext.