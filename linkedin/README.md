# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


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