import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

export default function Profile() {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="max-w-2xl mx-auto mt-6">
      <h1 className="text-2xl font-bold">Perfil</h1>
      <p>Nombre: {user.name}</p>
      <p>Correo: {user.email}</p>
    </div>
  );
}
