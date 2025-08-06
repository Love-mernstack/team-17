import React from 'react';
import BusinessCard from '../components/BuissnessCard';

const dummyBusinesses = [
  {
    name: "Star Cafe",
    category: "Restaurant",
    location: "Sector 17, Chandigarh",
    description: "Cozy cafe offering delicious coffee and free Wi-Fi.",
    images: ["https://res.cloudinary.com/demo/image/upload/v1700000000/starcafe1.jpg"],
    averageRating: 4.5,
    totalReviews: 20
  },
  {
    name: "Tech Zone",
    category: "Shop",
    location: "Elante Mall, Chandigarh",
    description: "All kinds of electronic gadgets and accessories.",
    images: ["https://res.cloudinary.com/demo/image/upload/v1700000000/techzone1.jpg"],
    averageRating: 4.2,
    totalReviews: 10
  },
  {
    name: "QuickFix Services",
    category: "Service",
    location: "Mohali Phase 8",
    description: "Fast and reliable home appliance repair services.",
    images: ["https://res.cloudinary.com/demo/image/upload/v1700000000/quickfix1.jpg"],
    averageRating: 4.8,
    totalReviews: 8
  }
];

const HomePage = () => {
  return (
    <div className="homepage-container">
      <h2>Explore Local Businesses</h2>
      <div className="business-grid">
        {dummyBusinesses.map((business, index) => (
          <BusinessCard key={index} business={business} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
