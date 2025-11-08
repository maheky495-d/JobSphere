const express = require('express');
const {
  getJobs,
  getJob,
  updateJob,
  deleteJob,
} = require('../controllers/jobController');

const { protect, recruiterOnly } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getJobs);

router.route('/:id')
  .get(getJob)
  .put(protect, recruiterOnly, updateJob)
  .delete(protect, recruiterOnly, deleteJob);

module.exports = router;