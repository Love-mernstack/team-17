const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
    try {
        const token = req.headers.authorization;
        if (!token) return res.json({ message: 'Unauthorized' });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: decoded.id, role: decoded.role };
        next();
    } catch (error) {
        res.json({ message: 'Invalid Token', error });
    }
};

exports.isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') return res.json({ message: 'Admin access only' });
    next();
};
