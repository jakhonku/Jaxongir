import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <div className="hero">
        <h2>Preserving the Heritage of Shashmaqom</h2>
        <p>Explore the timeless melodies and intricate structures of Central Asian classical music.</p>
        <Link to="/library" className="btn-primary">Enter Library</Link>
      </div>
    </div>
  );
};

export default LandingPage;
