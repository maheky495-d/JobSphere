const express = require('express');
const {
  registerUser,
  registerRecruiter,
  loginUser,
  loginRecruiter,
  getMe,
} = require('../controllers/authController');

const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register/user', registerUser);
router.post('/register/recruiter', registerRecruiter);
router.post('/login/user', loginUser);
router.post('/login/recruiter', loginRecruiter);
router.get('/me', protect, getMe);

module.exports = router;