import React from "react";
import "../css/Home.css";
import movvie from "../assets/img/movvie.png";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="dd">
        <h1> Movie Random</h1>
        <img src={movvie} alt="movie Logo" className="movieL" />
        <p> Scopri nuovi film o serie tv giorno per giorno!</p>
        <button onClick={() => navigate("/random")} className="btn">
          Clicca! 🎬
        </button>
      </div>
    </div>
  );
};

export default Home;
