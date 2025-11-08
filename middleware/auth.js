const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Recruiter = require('../models/Recruiter');

// Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    // Set token from Bearer token in header
    token = req.headers.authorization.split(' ')[1];
  }

  // Make sure token exists
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Check if user exists
    let user = await User.findById(decoded.id);
    if (user) {
      req.user = user;
      req.userType = 'user';
      return next();
    }

    // Check if recruiter exists
    let recruiter = await Recruiter.findById(decoded.id);
    if (recruiter) {
      req.user = recruiter;
      req.userType = 'recruiter';
      return next();
    }

    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Not authorized to access this route' });
  }
};

// Grant access to specific roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (req.userType === 'user' && !roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `User role ${req.user.role} is not authorized to access this route`,
      });
    }
    next();
  };
};

// Check if user is a recruiter
exports.recruiterOnly = (req, res, next) => {
  if (req.userType !== 'recruiter') {
    return res.status(403).json({
      success: false,
      message: 'Only recruiters can access this route',
    });
  }
  next();
};