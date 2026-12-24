
import React from "react";
import { useNavigate } from "react-router-dom";
import "./WinterBanner.css";

const WinterBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="atelier-winter-banner">
      <div className="atelier-winter-content">
        <p className="atelier-winter-label">
          ATELIER PRESENTS
        </p>

        <h1>WINTER COLLECTION 2026</h1>

        <p className="atelier-winter-description">
          Stay warm. Look beautiful.
          <br />
          Discover your favourite winter styles.
        </p>

        <button
          className="atelier-winter-shop"
          onClick={() => navigate("/WinterCollection")}
        >
          SHOP WINTER COLLECTION
        </button>
      </div>
    </section>
  );
};

export default WinterBanner;
