const express = require('express');
const {
  getUsers,
  getUser,
  updateUser,
  addExperience,
  addEducation,
  applyForJob,
  uploadResume,
} = require('../controllers/userController');

const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(protect, authorize('admin'), getUsers);

router.route('/:id')
  .get(protect, getUser)
  .put(protect, updateUser);

router.route('/:id/experience').put(protect, addExperience);
router.route('/:id/education').put(protect, addEducation);
router.route('/:id/resume').post(protect, uploadResume);
router.route('/:id/apply/:jobId').post(protect, applyForJob);

module.exports = router;