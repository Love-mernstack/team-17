import React from 'react';


const BusinessCard = ({ business }) => {
  return (
    <div className="business-card">
      <img src={business.images[0]} alt={business.name} className="business-image" />
      <div className="business-content">
        <h3>{business.name}</h3>
        <p className="category">{business.category}</p>
        <p>{business.description}</p>
        <p className="rating">⭐ {business.averageRating} ({business.totalReviews} Reviews)</p>
      </div>
    </div>
  );
};

export default BusinessCard;
