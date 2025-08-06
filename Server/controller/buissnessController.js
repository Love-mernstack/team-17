const Business = require('../models/Buissness');
const User = require('../models/User');

exports.createBusiness = async (req, res) => {
    try {
        const { name, category, location, description, images } = req.body;

        const business = await Business.create({
            name,
            category,
            location,
            description,
            images,
            createdBy: req.user.id  // From JWT middleware
        });

        // Update User Role to Admin
        await User.findByIdAndUpdate(req.user.id, { role: 'admin' });

        res.json({ message: 'Business registered & account upgraded to Admin', business });
    } catch (error) {
        res.json({ message: 'Failed to register business', error });
    }
};
exports.getAllBusinesses = async (req, res) => {
    try {
        const { category, location } = req.query;
        let filter = {};
        if (category) filter.category = category;
        if (location) filter.location = { $regex: location, $options: 'i' };
        const businesses = await Business.find(filter);
        res.json({ businesses });
    } catch (error) {
        res.json({ message: 'Failed to fetch businesses', error });
    }
};
exports.getBusinessById = async (req, res) => {
    try {
        const business = await Business.findById(req.params.id);
        res.json({ business });
    } catch (error) {
        res.json({ message: 'Business not found', error });
    }
};
