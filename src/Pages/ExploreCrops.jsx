// src/components/ExploreCrops.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../Pages/ExploreCrops.css";

const ExploreCrops = () => {
  const [crops, setCrops] = useState([]); // State to store fetched crops
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [placeFilter, setPlaceFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  // Fetch crops from the backend on component mount
  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/crops");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setCrops(data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };
    fetchCrops();
  }, []);

  const clearFilters = () => {
    setSearch("");
    setPlaceFilter("");
    setPriceFilter("");
    setBrandFilter("");
    setSortOrder("");
  };

  let filteredCrops = crops.filter((crop) => {
    const matchesName = crop.name.toLowerCase().includes(search.toLowerCase());
    const matchesPlace = crop.place.toLowerCase().includes(placeFilter.toLowerCase());
    const matchesBrand = brandFilter ? crop.brand === brandFilter : true;
    const matchesPrice =
      priceFilter === "under100" ? crop.price < 100 :
      priceFilter === "100to150" ? crop.price >= 100 && crop.price <= 150 :
      priceFilter === "above150" ? crop.price > 150 :
      true;

    return matchesName && matchesPlace && matchesBrand && matchesPrice;
  });

  if (sortOrder === "asc") {
    filteredCrops.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "desc") {
    filteredCrops.sort((a, b) => b.price - a.price);
  }

  const brands = [...new Set(crops.map((crop) => crop.brand))];

  if (loading) return <p>Loading crops...</p>;
  if (error) return <p>Error loading crops: {error.message}</p>;

  return (
    <div className="explore-page">
      <h2>🌾 Explore Crops</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Search by product name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="text"
          placeholder="Filter by place..."
          value={placeFilter}
          onChange={(e) => setPlaceFilter(e.target.value)}
        />
        <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
          <option value="">All Prices</option>
          <option value="under100">Under ₹100</option>
          <option value="100to150">₹100 to ₹150</option>
          <option value="above150">Above ₹150</option>
        </select>
        <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
          <option value="">All Brands</option>
          {brands.map((brand, index) => (
            <option key={index} value={brand}>{brand}</option>
          ))}
        </select>
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="">Sort by Price</option>
          <option value="asc">Low to High</option>
          <option value="desc">High to Low</option>
        </select>
        <button className="clear-button" onClick={clearFilters}>Clear Filters</button>
      </div>
      <div className="crop-grid">
        {filteredCrops.length > 0 ? (
          filteredCrops.map((crop) => (
            <Link to={`/farmer/${crop.farmerId}`} className="crop-card" key={crop._id}>
              <img src={crop.image} alt={crop.name} />
              <h3>{crop.name}</h3>
              <p>Brand: {crop.brand}</p>
              <p>Place: {crop.place}</p>
              <p>Price: ₹{crop.price}</p>
              <button>View Farmer</button>
            </Link>
          ))
        ) : (
          <p>No crops found.</p>
        )}
      </div>
    </div>
  );
};

export default ExploreCrops;