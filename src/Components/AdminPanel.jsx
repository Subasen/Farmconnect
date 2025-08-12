// src/components/AdminPanel.jsx
import React, { useState, useEffect } from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import "./AdminPanel.css";
import farmersData from "../data/farmers.json"; // Corrected import for JSON

// ProductsSection now fetches and displays products in a table
const ProductsSection = ({ openModal, crops, setCrops }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCrops = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:5000/api/crops");
        if (!response.ok) {
          throw new Error("Failed to fetch crops");
        }
        const data = await response.json();
        setCrops(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCrops();
  }, [setCrops]);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await fetch(`http://localhost:5000/api/crops/${id}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          throw new Error("Failed to delete crop");
        }
        setCrops(crops.filter((crop) => crop._id !== id));
        alert("Crop deleted successfully!");
      } catch (error) {
        console.error("Error deleting crop:", error);
        alert("Error deleting crop.");
      }
    }
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Products</h2>
        <button className="add-product-button" onClick={openModal}>
          Add New Product
        </button>
      </div>

      {crops.length > 0 ? (
        <table className="products-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Place</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {crops.map((crop) => (
              <tr key={crop._id}>
                <td>
                  <img
                    src={crop.image}
                    alt={crop.name}
                    style={{ width: "50px", height: "50px", objectFit: "cover" }}
                  />
                </td>
                <td>{crop.name}</td>
                <td>{crop.brand}</td>
                <td>₹{crop.price}</td>
                <td>{crop.place}</td>
                <td>
                  <button className="delete-button" onClick={() => handleDelete(crop._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No products found. Add a new one to get started.</p>
      )}
    </div>
  );
};

const FarmersSection = () => (
  <div>
    <h2>Farmers</h2>
    <p>Manage farmer accounts and their details.</p>
    {/* You could add a table of farmers here */}
  </div>
);

const AdminPanel = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [crops, setCrops] = useState([]);
  const [newCrop, setNewCrop] = useState({
    name: "",
    brand: "",
    price: "",
    place: "",
    image: "",
    farmerId: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "brand") {
      const selectedFarmer = farmersData.find(farmer => farmer.brand === value);
      setNewCrop({
        ...newCrop,
        brand: value,
        place: selectedFarmer ? selectedFarmer.location : "",
        farmerId: selectedFarmer ? selectedFarmer.id : "",
      });
    } else {
      setNewCrop({ ...newCrop, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/crops", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCrop),
      });
      if (!response.ok) {
        throw new Error("Failed to add crop");
      }
      const addedCrop = await response.json();
      setCrops([...crops, addedCrop]);
      alert("Crop added successfully!");
      setNewCrop({
        name: "",
        brand: "",
        price: "",
        place: "",
        image: "",
        farmerId: "",
      });
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error adding crop:", error);
      alert("Error adding crop.");
    }
  };

  return (
    <div className="admin-container">
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Admin Dashboard</h3>
        </div>
        <ul className="sidebar-nav">
          <li>
            <Link to="/admin/products">Products</Link>
          </li>
          <li>
            <Link to="/admin/farmers">Farmers</Link>
          </li>
        </ul>
      </div>

      <div className="admin-content">
        <Routes>
          <Route
            path="products"
            element={
              <ProductsSection
                openModal={() => setIsModalOpen(true)}
                crops={crops}
                setCrops={setCrops}
              />
            }
          />
          <Route path="farmers" element={<FarmersSection />} />
          <Route
            path="/"
            element={
              <ProductsSection
                openModal={() => setIsModalOpen(true)}
                crops={crops}
                setCrops={setCrops}
              />
            }
          />
        </Routes>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Add New Crop</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={newCrop.name}
                onChange={handleChange}
                required
              />

              <select
                name="brand"
                value={newCrop.brand}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select a Brand
                </option>
                {farmersData.map((farmer) => (
                  <option key={farmer.id} value={farmer.brand}>
                    {farmer.brand} ({farmer.name})
                  </option>
                ))}
              </select>

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={newCrop.price}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="place"
                placeholder="Place"
                value={newCrop.place}
                onChange={handleChange}
                required
                readOnly
              />
              <input
                type="text"
                name="image"
                placeholder="Image URL"
                value={newCrop.image}
                onChange={handleChange}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="submit-button">
                  Add Crop
                </button>
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;