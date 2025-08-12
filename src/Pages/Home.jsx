import React from "react";
import { Carousel } from "react-bootstrap";
import { useNavigate } from 'react-router-dom';
import "./Home.css";
import hero1 from "../assets/homepic.jpg";
import hero2 from "../assets/home1.jpg";
import hero3 from "../assets/home2.jpg";

const Home = () => {
  const navigate = useNavigate();
  const handleSeeServices = () => {
    navigate('/services'); // Navigate to the ServicesPage route
  };
  return (
    <div>
      <Carousel fade controls indicators interval={5000}>
        {/* Slide 1 */}
        <Carousel.Item>
          <div
            className="carousel-bg"
            style={{
              backgroundImage: `url(${hero1})`,
            }}
          >
            <div className="carousel-caption">
              <p className="tagline">Better Agriculture for Better Future</p>
              <h1 className="main-title">
                Every Crop Counts,<br />Every Farmer Matters.
              </h1>
              <p className="desc">
                The paramount doctrine of the economic and technological euphoria...
              </p>
              <button className="cta-button" onClick={handleSeeServices}>
                See Our Services ➜
              </button>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 2 */}
        <Carousel.Item>
          <div
            className="carousel-bg"
            style={{
              backgroundImage: `url(${hero2})`,
            }}
          >
            <div className="carousel-caption">
              <p className="tagline">Empowering Farmers with Technology</p>
              <h1 className="main-title">
                Connect Directly <br /> with Buyers Nationwide.
              </h1>
              <p className="desc">
                Build transparent trade, share your harvest, and grow your impact.
              </p>
              <button className="cta-button">Start Exploring ➜</button>
            </div>
          </div>
        </Carousel.Item>

        {/* Slide 3 */}
        <Carousel.Item>
          <div
            className="carousel-bg"
            style={{
              backgroundImage: `url(${hero3})`,
            }}
          >
            <div className="carousel-caption">
              <p className="tagline">Smart Farming, Bright Future</p>
              <h1 className="main-title">
                Let’s Build a <br /> Greener Tomorrow Together.
              </h1>
              <p className="desc">
                Share farming tips, track your produce, and expand your reach.
              </p>
              <button className="cta-button">Join Now ➜</button>
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </div>
  );
};

export default Home;
