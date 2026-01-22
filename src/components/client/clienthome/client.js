import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./client.css";
import { FiFilter } from "react-icons/fi";
import chefs from "./chefs";
import BookingModal from "../boking/bookingModal";

export default function Client() {
  const Navigate = useNavigate();
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChef, setSelectedChef] = useState(null);

  // state for filters
  const [filters, setFilters] = useState({
    cuisine: null,
    price: null,
    rating: null,
  });

  // toggle function
  const handleFilter = (type, value) => {
    setFilters((prev) => ({
      ...prev,
      [type]: prev[type] === value ? null : value, // toggle on/off
    }));
  };

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const filteredChefs = chefs.filter((chef) => {
    const matchesSearchTerm =
      chef.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      chef.cuisine.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesSearchTerm;
  });

  // useEffect(() => {
  //   console.log('selectedChef updated:', selectedChef);
  // }, [selectedChef]);

  return (
    <div>
      {/* Header */}
      <section className="header-section">
        <div className="logo flex">
          <div className="round-logo"></div>
          <h1 className="font-bold text-2xl">ChefConnect</h1>
        </div>

        <div className="nav-links flex">
          <a href="/chef" className="nav-link">
            Find Chefs
          </a>
          <a href="/bookings" className="nav-link">
            My Bookings
          </a>
          <a href="/analytics" className="nav-link">
            Analytics
          </a>
        </div>

        <div className="auth-buttons flex p-2 gap-2">
          <button className="login-btn" onClick={() => Navigate("/login")}>
            Login
          </button>
          <button className="signup-btn bg-orange-500 text-white font-bold py-2 px-4 rounded">
            Sign Up
          </button>
        </div>
      </section>
      {/* Hero + Filters */}
      <section className="hero-section flex flex-col bg-gray-100 py-10">
        <h1 className="text-4xl font-bold mb-4">Find Your Perfect Chef</h1>

        <div className="search-filters">
          {/* Search Bar */}
          <div className="search-bar-container flex">
            <input
              type="text"
              placeholder="Search for chefs, cuisines, or locations"
              className="search-bar"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              // onChange={(e) => setSearchTerm(e.target.value)}
              className="search-btn bg-orange-500 text-white font-bold py-2 px-4 rounded"
            >
              Search
            </button>
          </div>
          <button
            className="filter-toggle-btn flex items-center gap-2 mt-4 bg-white border border-gray-300 rounded py-2 px-4"
            onClick={toggleFilters}
          >
            <FiFilter size={20} /> Filters
          </button>
          {/* Filters */}
          {showFilters && (
            <div className="filters mt-4 flex flex-wrap gap-2">
              <button
                className={`filter-btn py-2 rounded border ${
                  filters.cuisine
                    ? "bg-orange-500 text-white"
                    : "bg-white border-gray-300"
                }`}
                onClick={() => handleFilter("cuisine", "Italian")}
              >
                Cuisine
              </button>

              <button
                className={`filter-btn py-2 px-4 rounded border ${
                  filters.price
                    ? "bg-orange-500 text-white"
                    : "bg-white border-gray-300"
                }`}
                onClick={() => handleFilter("price", "$$")}
              >
                Price Range
              </button>

              <button
                className={`filter-btn py-2 px-4 rounded border ${
                  filters.rating
                    ? "bg-orange-500 text-white"
                    : "bg-white border-gray-300"
                }`}
                onClick={() => handleFilter("rating", "4+")}
              >
                Ratings
              </button>
            </div>
          )}
        </div>
      </section>
      <section className="chefs-section">
        {filteredChefs.length > 0 ? (
          filteredChefs.map((chef) => (
            <div key={chef.id} className="chef-card">
              <div className="chef-image">
                <img
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hlZnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
                  alt="Chef Mario Rossi"
                />
                <div className="chef-overlay">
                  <div className="chef-info">
                    <h4 className="chef-name ">{chef.name}</h4>
                    <p className="chef-cuisine">{chef.cuisine}</p>
                  </div>

                  <div className="chef-details">
                    <h4 className="chef-rating text-amber-300">
                      Rating: {chef.rating}
                    </h4>
                    <p className="chef-price"> {chef.price}</p>
                  </div>
                </div>
              </div>
              <p className="chef-description">{chef.description}</p>
              <button
                onClick={() => setSelectedChef(chef)}
                className="prof-btn bg-orange-500 text-white font-bold py-2 px-4 rounded"
              >
                Book Now
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No chefs found matching your criteria.</p>
        )}
      </section>
      {selectedChef && (
      <BookingModal chef={selectedChef} onclose={() => setSelectedChef(null)} />)}

    </div>
  );
}
