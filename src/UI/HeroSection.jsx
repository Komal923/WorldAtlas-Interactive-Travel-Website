import React, { useState } from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";

export const HeroSection = () => {
  const [search, setSearch] = useState("");

  return (
    <main className="hero-section main">

      {/* HERO TOP */}
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">
            Explore the world, one country at a time 🌍
          </h1>

          <p className="paragraph">
            Discover country details like population, culture, currency,
            region, and travel information easily.
          </p>

          {/* SEARCH */}
          <div className="hero-search">
            <input
              type="text"
              placeholder="Search country (India, Japan...)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="search-btn">
              <FaSearch />
            </button>
          </div>

          {/* BUTTONS */}
          <div className="hero-buttons">
            <button className="btn btn-primary">
              Start Exploring <FaArrowRightLong />
            </button>
            <button className="btn btn-outline">
              Popular Countries
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/image2.png"
            alt="World Travel"
            className="banner-image"
          />
        </div>
      </div>

      {/* FEATURES */}
      <div className="container features-section grid grid-four-cols">
        <div className="feature-card">
          🌍
          <h3>195+ Countries</h3>
          <p>Explore all countries with detailed info.</p>
        </div>

        <div className="feature-card">
          🔍
          <h3>Smart Search</h3>
          <p>Find countries quickly & easily.</p>
        </div>

        <div className="feature-card">
          📊
          <h3>Live Data</h3>
          <p>Population, region & currency.</p>
        </div>

        <div className="feature-card">
          ✈️
          <h3>Travel Friendly</h3>
          <p>Perfect for travelers & students.</p>
        </div>
      </div>

      {/* STATS */}
      <div className="stats-section">
        <div className="container grid grid-four-cols">
          <div>
            <h2>195+</h2>
            <p>Countries</p>
          </div>
          <div>
            <h2>7</h2>
            <p>Continents</p>
          </div>
          <div>
            <h2>100+</h2>
            <p>Languages</p>
          </div>
          <div>
            <h2>24/7</h2>
            <p>Access</p>
          </div>
        </div>
      </div>

    </main>
  );
};
