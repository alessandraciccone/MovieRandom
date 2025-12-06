import React, { useState, useEffect } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

const API_KEY = "18dd456e970cac7ffaf4bae1adf6d8c5";
const BASE_URL = "https://api.themoviedb.org/3";

const RandomMovie = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const page = Math.floor(Math.random() * 50) + 1;

        // Fetch film popolari
        const res = await fetch(
          `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=it-IT&page=${page}`
        );
        const data = await res.json();

        const randomMovie =
          data.results[Math.floor(Math.random() * data.results.length)];

        // Fetch dettagli del film
        const detailsRes = await fetch(
          `${BASE_URL}/movie/${randomMovie.id}?api_key=${API_KEY}&language=it-IT&append_to_response=videos,credits`
        );
        const details = await detailsRes.json();

        setMovie(details);
      } catch (err) {
        console.error(err);
      }
    };

    fetchMovie();
  }, []);

  if (!movie) return <p>Caricamento...</p>;

  const trailer = movie.videos?.results?.find((v) => v.type === "Trailer");

  return (
    <div>
      <Card>
        <Card.Img
          variant="top"
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
        />

        <Card.Body>
          <Card.Title>{movie.title}</Card.Title>
          <Card.Text>{movie.overview}</Card.Text>
          <Card.Text>
            <strong>Cast:</strong>{" "}
            {movie.credits?.cast
              ?.slice(0, 5)
              ?.map((c) => c.name)
              ?.join(", ")}
          </Card.Text>

          {trailer && (
            <Button
              variant="primary"
              href={`https://www.youtube.com/watch?v=${trailer.key}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Guarda il trailer 🎬
            </Button>
          )}
        </Card.Body>
      </Card>
    </div>
  );
};

export default RandomMovie;
