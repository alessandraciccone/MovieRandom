import React from "react";
import "../css/Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <p className="footerText">
        🎬 Movie Random • Scopri un nuovo film ogni giorno 🍿
      </p>
      <div className="footerIcons">
        <span role="img" aria-label="pellicola">
          🎞️
        </span>
        <span role="img" aria-label="popcorn">
          🍿
        </span>
        <span role="img" aria-label="stella">
          🌟
        </span>
        <span role="img" aria-label="clapper">
          🎬
        </span>
        <hr></hr>
      </div>
      <p className="footerCopy">
        {" "}
        @{new Date().getFullYear()} Alessandra • Made with ❤️
      </p>{" "}
    </footer>
  );
};

export default Footer;
