// pages/Home.jsx
import React from "react";
import Card from "../components/Card";
import FeedCard from "../components/FeedCard";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col md:flex-row gap-6">
      {/* Sidebar con perfil */}
      <div className="md:w-1/3">
        <Card />
      </div>

      {/* Feed principal */}
      <div className="md:w-2/3">
        <FeedCard />
        <FeedCard />
        <FeedCard />
      </div>
    </div>
  );
}

export default Home;
