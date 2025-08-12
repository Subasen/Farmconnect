// src/components/FarmerDashboard.jsx
import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom"; 
import "../Pages/FarmerDashboard.css";

const FarmerDashboard = () => {
  const { id } = useParams();
  const location = useLocation(); // Use this hook to get the state
  const canEdit = location.state?.canEdit || false; // Check for the canEdit flag

  const [farmer, setFarmer] = useState(null);
  const [farmerCrops, setFarmerCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [postImage, setPostImage] = useState("");
  const [postName, setPostName] = useState("");
  const [postPrice, setPostPrice] = useState("");
  const [postDescription, setPostDescription] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [profileData, setProfileData] = useState({
    name: "",
    location: "",
    contact: "",
    about: "",
    delivery: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const farmerResponse = await fetch(`http://localhost:5000/api/farmers/${id}`);
        if (!farmerResponse.ok) {
          throw new Error("Farmer not found");
        }
        const farmerData = await farmerResponse.json();
        setFarmer(farmerData);

        setProfileData({
          name: farmerData.name,
          location: farmerData.location,
          contact: farmerData.contact,
          about: farmerData.about || "",
          delivery: farmerData.delivery || "",
        });

        const cropsResponse = await fetch(`http://localhost:5000/api/crops/farmer/${id}`);
        if (!cropsResponse.ok) {
          throw new Error("Failed to fetch crops");
        }
        const cropsData = await cropsResponse.json();
        setFarmerCrops(cropsData);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <p className="loading-message">Loading farmer dashboard...</p>;
  if (error) return <p className="error-message">{error}</p>;
  if (!farmer) return <p className="not-found">Farmer not found.</p>;

  const handlePostCrop = () => {
    if (postName && postPrice && postDescription && postImage) {
      setFarmerCrops([
        ...farmerCrops,
        {
          name: postName,
          price: postPrice,
          description: postDescription,
          image: postImage,
        },
      ]);
      setPostName("");
      setPostPrice("");
      setPostDescription("");
      setPostImage("");
      setShowModal(false);
      setSuccessMsg("✅ Crop posted successfully!");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  return (
    <div className="farmer-dashboard-container">
    <div className="farmer-dashboard">
      <div className="dashboard-top-section">
        <img src={farmer.image} alt={farmer.name} className="farmer-avatar" />
        <div className="farmer-meta">
          <h2>{profileData.name}'s Profile</h2>
          <p>📍 {profileData.location}</p>
          <p>📧 {profileData.contact}</p>
          <p>👨‍🌾 {profileData.about}</p>
          <p>🚚 {profileData.delivery}</p>

          {/* Conditionally render the edit button */}
          {canEdit && (
             <div className="edit-options">
            <button className="contact-btn" onClick={() => setIsEditing(!isEditing)}>
              {isEditing ? "Cancel Edit" : "✏️ Edit Profile"}
            </button>
            </div>
          )}
          
          <a
            href={`https://wa.me/${farmer.whatsapp || "+919787161429"}`}
            target="_blank"
            rel="noreferrer"
            className="whatsapp-btn"
          >
            💬 WhatsApp
          </a>

          {isEditing && (
            <div className="edit-profile">
              <input
                type="text"
                placeholder="Name"
                value={profileData.name}
                onChange={(e) =>
                  setProfileData({ ...profileData, name: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Location"
                value={profileData.location}
                onChange={(e) =>
                  setProfileData({ ...profileData, location: e.target.value })
                }
              />
              <input
                type="email"
                placeholder="Contact Email"
                value={profileData.contact}
                onChange={(e) =>
                  setProfileData({ ...profileData, contact: e.target.value })
                }
              />
              <textarea
                placeholder="About Farmer"
                value={profileData.about}
                onChange={(e) =>
                  setProfileData({ ...profileData, about: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Delivery Info"
                value={profileData.delivery}
                onChange={(e) =>
                  setProfileData({ ...profileData, delivery: e.target.value })
                }
              />
              <button onClick={() => setIsEditing(false)}>💾 Save</button>
            </div>
          )}
        </div>
      </div>

      <h3 className="crop-section-title">🌱 Crops by {profileData.name}</h3>
      <div className="crop-card-grid">
        {farmerCrops.length > 0 ? (
          farmerCrops.map((crop) => (
            <div key={crop._id} className="crop-card">
              <img src={crop.image} alt={crop.name} />
              <div className="crop-card-body">
                <h3>{crop.name}</h3>
                <p>₹{crop.price}</p>
                <p>{crop.brand}</p>
              </div>
            </div>
          ))
        ) : (
          <p>This farmer has no crops listed yet.</p>
        )}
      </div>

      <div className="upload-section">
        <button className="upload-btn" onClick={() => setShowModal(true)}>
          ➕ Upload New Crop
        </button>
        {successMsg && <p className="success-msg">{successMsg}</p>}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>📝 New Crop Post</h3>
            <input type="text" placeholder="Crop Name" value={postName} onChange={(e) => setPostName(e.target.value)} />
            <input type="number" placeholder="Price (₹)" value={postPrice} onChange={(e) => setPostPrice(e.target.value)} />
            <textarea placeholder="Description..." value={postDescription} onChange={(e) => setPostDescription(e.target.value)} />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onloadend = () => setPostImage(reader.result);
                  reader.readAsDataURL(file);
                }
              }}
            />
            <div className="modal-buttons">
              <button onClick={handlePostCrop}>📤 Post</button>
              <button className="close-btn" onClick={() => setShowModal(false)}>❌ Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

export default FarmerDashboard;