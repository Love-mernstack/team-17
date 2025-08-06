const Review = require('../models/Review');
const Business = require('../models/Buissness');

exports.submitReview = async (req, res) => {
    try {
        const { businessId, rating, reviewText, images } = req.body;
        const review = await Review.create({
            businessId,
            userId: req.user.id,
            rating,
            reviewText,
            images,
            status: 'pending'
        });
        res.json({ message: 'Review submitted for approval', review });
    } catch (error) {
        res.json({ message: 'Failed to submit review', error });
    }
};

// Admin - Approve or Reject Review
exports.updateReviewStatus = async (req, res) => {
    try {
        const { status } = req.body;  // status: 'approved' or 'rejected'
        const review = await Review.findById(req.params.id);
        if (!review) return res.json({ message: 'Review not found' });

        review.status = status;
        await review.save();

        // Update Business Rating if Approved
        if (status === 'approved') {
            const approvedReviews = await Review.find({ businessId: review.businessId, status: 'approved' });
            const totalReviews = approvedReviews.length;
            const averageRating = approvedReviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews;

            await Business.findByIdAndUpdate(review.businessId, {
                averageRating: averageRating.toFixed(1),
                totalReviews
            });
        }

        res.json({ message: `Review ${status} successfully` });
    } catch (error) {
        res.json({ message: 'Failed to update review status', error });
    }
};

exports.getPendingReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ status: 'pending' }).populate('businessId').populate('userId');
        res.json({ reviews });
    } catch (error) {
        res.json({ message: 'Failed to fetch pending reviews', error });
    }
};
