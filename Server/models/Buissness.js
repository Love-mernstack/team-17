const mongoose = require('mongoose');

const businessSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    category: { 
        type: String, 
        required: true, 
        enum: ['Restaurant', 'Shop', 'Service', 'Salon', 'Grocery', 'Other'] 
    },
    location: { type: String, required: true },
    description: { type: String },
    images: [{ type: String }],  // Cloudinary URLs
    averageRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Business', businessSchema);
