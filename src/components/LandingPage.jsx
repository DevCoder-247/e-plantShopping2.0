// src/components/LandingPage.jsx
import { Link } from 'react-router-dom';
import './LandingPage.css'; // Create this CSS file for styling

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>Welcome to your one-stop shop for beautiful houseplants. We offer a wide variety of plants to bring life and joy to your home. Explore our collection and find your perfect plant companion today!</p>
        <Link to="/products">
          <button className="get-started-btn">Get Started</button>
        </Link>
      </div>
    </div>
  );
};
export default LandingPage;