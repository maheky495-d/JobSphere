const express = require('express');
const {
  getRecruiters,
  getRecruiter,
  updateRecruiter,
  createJob,
  getRecruiterJobs,
  updateApplicantStatus,
  getJobApplicants,
  downloadApplicantCV,
} = require('../controllers/recruiterController');

const { protect, authorize, recruiterOnly } = require('../middleware/auth');

const router = express.Router();

router.route('/').get(protect, authorize('admin'), getRecruiters);

router.route('/:id')
  .get(protect, getRecruiter)
  .put(protect, recruiterOnly, updateRecruiter);

router.route('/:id/jobs')
  .post(protect, recruiterOnly, createJob)
  .get(protect, getRecruiterJobs);

router.route('/:id/jobs/:jobId/applicants')
  .get(protect, recruiterOnly, getJobApplicants);

router.route('/:id/jobs/:jobId/applicants/:applicantId')
  .put(protect, recruiterOnly, updateApplicantStatus);

router.route('/:id/jobs/:jobId/applicants/:applicantId/cv')
  .get(protect, recruiterOnly, downloadApplicantCV);

module.exports = router;