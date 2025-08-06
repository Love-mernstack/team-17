import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    // Redirect to businesses page with search params
    navigate(`/businesses?search=${searchTerm}&category=${category}`);
  };
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">ReviewPlatform</Link>     
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/businesses">Businesses</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </div>

      {/* Filter Section */}
      <div className="filter-container">
        <form onSubmit={handleSearch} className="filter-form">
          <input
            type="text"
            placeholder="Search businesses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="filter-input"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="filter-select"
          >
            <option value="">All Categories</option>
            <option value="Restaurant">Restaurant</option>
            <option value="Shop">Shop</option>
            <option value="Service">Service</option>
            <option value="Grocery">Grocery</option>
            <option value="Salon">Salon</option>
          </select>
          <button type="submit" className="filter-button">Search</button>
        </form>
      </div>
    </header>
  );
};

export default Header;
