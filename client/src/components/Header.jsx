import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <h1><Link to="/">Shashmaqom Archive</Link></h1>
        <nav>
          <Link to="/library">Library</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
