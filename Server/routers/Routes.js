const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');
const businessController = require('../controller/buissnessController');
const reviewController = require('../controller/reviewController');
const { protect, isAdmin } = require('../middlewares/authMiddleware');

// Auth Routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Business Routes
router.post('/business', protect, businessController.createBusiness);
router.get('/businesses', businessController.getAllBusinesses);
router.get('/business/:id', businessController.getBusinessById);

// Review Routes
router.post('/review', protect, reviewController.submitReview);
router.get('/admin/reviews', protect, isAdmin, reviewController.getPendingReviews);
router.put('/admin/review/:id/status', protect, isAdmin, reviewController.updateReviewStatus);

module.exports = router;
