import React, { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import "../css/RandomMovie.css";
import mpop from "../assets/img/mpop.png";
import { Link } from "react-router-dom";

const API_KEY = "18dd456e970cac7ffaf4bae1adf6d8c5";
const BASE_URL = "https://api.themoviedb.org/3";

const RandomMovie = () => {
  const [movie, setMovie] = useState(null);

  // Funzione riutilizzabile per fetchare un film random
  const fetchMovie = async () => {
    try {
      const page = Math.floor(Math.random() * 50) + 1;

      const res = await fetch(
        `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=it-IT&page=${page}`
      );
      const data = await res.json();

      const randomMovie =
        data.results[Math.floor(Math.random() * data.results.length)];

      const detailsRes = await fetch(
        `${BASE_URL}/movie/${randomMovie.id}?api_key=${API_KEY}&language=it-IT&append_to_response=videos,credits`
      );
      const details = await detailsRes.json();

      setMovie(details);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const init = async () => {
      await fetchMovie();
    };
    init();
  }, []);

  if (!movie) return <p>Caricamento...</p>;

  const trailer = movie.videos?.results?.find((v) => v.type === "Trailer");

  return (
    <div>
      <div className="dImgMovie">
        <Link to="/">
          <img src={mpop} alt="moovie logo" className="mpop" />
        </Link>
      </div>
      <div className="divMovie">
        <Card className="cardMovie">
          <Card.Img
            className="imgMovie"
            variant="top"
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
          />
          <Card.Body className="bodyMovie">
            <Card.Title className="titleMovie">{movie.title}</Card.Title>
            <Card.Text className="movieText">{movie.overview}</Card.Text>
            <Card.Text className="castMovie">
              <strong className="cName">Cast:</strong>{" "}
              {movie.credits?.cast
                ?.slice(0, 5)
                ?.map((c) => c.name)
                ?.join(", ")}
            </Card.Text>
            <div className="divBtn">
              {trailer && (
                <Button
                  className="trailerBtn"
                  variant="primary"
                  href={`https://www.youtube.com/watch?v=${trailer.key}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="btnContent">Guarda il trailer</span>{" "}
                  <span role="img" aria-label="pellicola">
                    🎬
                  </span>
                </Button>
              )}
              <Button className="btnRandom" onClick={fetchMovie}>
                <span className="btnContent">Cambia film</span>{" "}
                <span role="img" aria-label="dado">
                  🎲
                </span>
              </Button>
            </div>
          </Card.Body>
        </Card>
      </div>
    </div>
  );
};

export default RandomMovie;
