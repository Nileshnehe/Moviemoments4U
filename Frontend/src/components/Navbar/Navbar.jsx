import { Search } from 'lucide-react';
import React, { useState, useRef } from "react";
import "./Navbar.scss";

const Navbar = () => {
  const [query, setQuery] = useState("");
  const inputRef = useRef();
  const movies = [
    "Avengers",
    "Avatar",
    "Interstellar",
    "Inception",
    "Joker",
    "Titanic",
    "Batman",
    "Iron Man",
    "Spider Man",
    "Doctor Strange",
    "Thor",
    "Hulk",
    "Black Panther",
    "Captain America"
  ];

  const filteredMovies = movies
    .filter((movie) =>
      movie.toLowerCase().includes(query.toLowerCase())
    )
    .slice(0, 8); // only 8 results

  return (
    <nav className="navbar">

      {/* logo */}
      <div className="logo">
        MovieMoments4U
      </div>

      {/* nav links */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Trending</li>
        <li>Popular</li>
        <li>Top Rated</li>
      </ul>

      {/* search */}
      <div className="search-container">

        <div className="search-box">

          {!query && (
            <Search
              className="search-icon"
              onClick={() => inputRef.current.focus()}
            />
          )}

          <input
            ref={inputRef}
            type="text"
            placeholder="Search movie..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {query && (
            <span
              className="clear-btn"
              onClick={() => setQuery("")}
            >
              ✕
            </span>
          )}

        </div>

        {query && (
          <div className="search-results">

            {filteredMovies.length > 0 ? (
              filteredMovies.map((movie, index) => (
                <p key={index}>{movie}</p>
              ))
            ) : (
              <p>No Results</p>
            )}

          </div>
        )}

      </div>

    </nav>
  );
};

export default Navbar;