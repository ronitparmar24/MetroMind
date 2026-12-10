// backend-node/src/controllers/public.controller.js
const User = require('../models/User.model');
const Ticket = require('../models/Ticket.model');

// GET /api/public/stats
const getLandingStats = async (req, res, next) => {
  try {
    // Get real counts from DB
    const userCount = await User.countDocuments();
    
    const co2Agg = await Ticket.aggregate([
      { $group: { _id: null, total: { $sum: "$co2Saved" } } }
    ]);
    const realCo2Saved = co2Agg.length > 0 ? co2Agg[0].total : 0;

    // Real counts only. The landing page no longer shows usage numbers; anything
    // served here must match the database.
    const stats = {
      registeredUsers: userCount,
      stations: 32, // Blue + Red lines
      co2SavedKg: Math.round(realCo2Saved),
    };

    res.json({ success: true, stats });
  } catch (error) {
    next(error);
  }
};

module.exports = { getLandingStats };
