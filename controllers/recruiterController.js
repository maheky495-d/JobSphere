const Recruiter = require('../models/Recruiter');
const Job = require('../models/Job');
const User = require('../models/User');

// @desc    Get all recruiters
// @route   GET /api/recruiters
// @access  Private/Admin
exports.getRecruiters = async (req, res) => {
  try {
    const recruiters = await Recruiter.find();
    res.status(200).json({
      success: true,
      count: recruiters.length,
      data: recruiters,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get single recruiter
// @route   GET /api/recruiters/:id
// @access  Private
exports.getRecruiter = async (req, res) => {
  try {
    const recruiter = await Recruiter.findById(req.params.id);

    if (!recruiter) {
      return res.status(404).json({ success: false, message: 'Recruiter not found' });
    }

    res.status(200).json({
      success: true,
      data: recruiter,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Update recruiter profile
// @route   PUT /api/recruiters/:id
// @access  Private
exports.updateRecruiter = async (req, res) => {
  try {
    // Make sure recruiter is updating their own profile
    if (req.user.id !== req.params.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to update this profile' });
    }

    // Fields to update
    const fieldsToUpdate = {
      name: req.body.name,
      company: req.body.company,
      position: req.body.position,
      phone: req.body.phone,
      companyWebsite: req.body.companyWebsite,
    };

    const recruiter = await Recruiter.findByIdAndUpdate(req.params.id, fieldsToUpdate, {
      new: true,
      runValidators: true,
    });

    if (!recruiter) {
      return res.status(404).json({ success: false, message: 'Recruiter not found' });
    }

    res.status(200).json({
      success: true,
      data: recruiter,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Create a job posting
// @route   POST /api/recruiters/:id/jobs
// @access  Private
exports.createJob = async (req, res) => {
  try {
    // Make sure recruiter is creating job with their own profile
    if (req.user.id !== req.params.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to create job with this profile' });
    }

    const recruiter = await Recruiter.findById(req.params.id);
    if (!recruiter) {
      return res.status(404).json({ success: false, message: 'Recruiter not found' });
    }

    // Create job
    const job = await Job.create({
      ...req.body,
      recruiter: req.params.id,
    });

    // Add job to recruiter's job postings
    recruiter.jobPostings.push(job._id);
    await recruiter.save();

    res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get recruiter's job postings
// @route   GET /api/recruiters/:id/jobs
// @access  Private
exports.getRecruiterJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.params.id });

    res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Update job applicant status
// @route   PUT /api/recruiters/:id/jobs/:jobId/applicants/:applicantId
// @access  Private
exports.updateApplicantStatus = async (req, res) => {
  try {
    // Make sure recruiter is updating their own job posting
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.params.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to update this job' });
    }

    // Find applicant
    const applicantIndex = job.applicants.findIndex(
      (applicant) => applicant.user.toString() === req.params.applicantId
    );

    if (applicantIndex === -1) {
      return res.status(404).json({ success: false, message: 'Applicant not found' });
    }

    // Update status
    job.applicants[applicantIndex].status = req.body.status;
    await job.save();

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get job applicants with details
// @route   GET /api/recruiters/:id/jobs/:jobId/applicants
// @access  Private
exports.getJobApplicants = async (req, res) => {
  try {
    // Make sure recruiter is accessing their own job posting
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.params.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to access this job' });
    }

    // Get all applicants with their details
    const applicantsWithDetails = [];
    
    for (const applicant of job.applicants) {
      const user = await User.findById(applicant.user);
      if (user) {
        applicantsWithDetails.push({
          id: user._id,
          name: user.name,
          email: user.email,
          skills: user.skills,
          experience: user.experience,
          education: user.education,
          resume: user.resume,
          resumeFileName: user.resumeFileName,
          resumeFileType: user.resumeFileType,
          status: applicant.status,
          appliedAt: applicant.appliedAt
        });
      }
    }

    res.status(200).json({
      success: true,
      count: applicantsWithDetails.length,
      data: applicantsWithDetails,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Download applicant CV
// @route   GET /api/recruiters/:id/jobs/:jobId/applicants/:applicantId/cv
// @access  Private
exports.downloadApplicantCV = async (req, res) => {
  try {
    // Make sure recruiter is accessing their own job posting
    const job = await Job.findById(req.params.jobId);

    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    if (job.recruiter.toString() !== req.params.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to access this job' });
    }

    // Check if user is an applicant for this job
    const isApplicant = job.applicants.some(
      (applicant) => applicant.user.toString() === req.params.applicantId
    );

    if (!isApplicant) {
      return res.status(404).json({ success: false, message: 'Applicant not found for this job' });
    }

    // Get user and CV
    const user = await User.findById(req.params.applicantId);
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (!user.resume) {
      return res.status(404).json({ success: false, message: 'No CV found for this applicant' });
    }

    // Return the CV URL and file information
    res.status(200).json({
      success: true,
      data: {
        cvUrl: user.resume,
        fileName: user.resumeFileName || 'resume.pdf',
        fileType: user.resumeFileType || 'application/pdf'
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};