const User = require('../models/User');
const Job = require('../models/Job');

// @desc    Get all users
// @route   GET /api/users
// @access  Private/Admin
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get single user
// @route   GET /api/users/:id
// @access  Private
exports.getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/:id
// @access  Private
exports.updateUser = async (req, res) => {
  try {
    // Make sure user is updating their own profile
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this profile' });
    }

    // Fields to update
    const fieldsToUpdate = {
      name: req.body.name,
      skills: req.body.skills,
    };
    
    // Update resume if provided
    if (req.body.resume) {
      fieldsToUpdate.resume = req.body.resume;
    }
    
    if (req.body.resumeFileName) {
      fieldsToUpdate.resumeFileName = req.body.resumeFileName;
    }
    
    if (req.body.resumeFileType) {
      fieldsToUpdate.resumeFileType = req.body.resumeFileType;
    }

    const user = await User.findByIdAndUpdate(req.params.id, fieldsToUpdate, {
      new: true,
      runValidators: true,
    });

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Add experience to profile
// @route   PUT /api/users/:id/experience
// @access  Private
exports.addExperience = async (req, res) => {
  try {
    const { title, company, location, from, to, current, description } = req.body;

    // Make sure user is updating their own profile
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this profile' });
    }

    const newExp = {
      title,
      company,
      location,
      from,
      to,
      current,
      description,
    };

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.experience.unshift(newExp);
    await user.save();

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Add education to profile
// @route   PUT /api/users/:id/education
// @access  Private
exports.addEducation = async (req, res) => {
  try {
    const { school, degree, fieldOfStudy, from, to, current, description } = req.body;

    // Make sure user is updating their own profile
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this profile' });
    }

    const newEdu = {
      school,
      degree,
      fieldOfStudy,
      from,
      to,
      current,
      description,
    };

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    user.education.unshift(newEdu);
    await user.save();

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Upload CV/Resume
// @route   POST /api/users/:id/resume
// @access  Private
exports.uploadResume = async (req, res) => {
  try {
    // Make sure user is updating their own profile
    if (req.user.id !== req.params.id && req.user.role !== 'admin') {
      return res.status(401).json({ success: false, message: 'Not authorized to update this profile' });
    }

    const { resume, resumeFileName, resumeFileType } = req.body;

    if (!resume) {
      return res.status(400).json({ success: false, message: 'Please provide a resume file' });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Update resume fields
    user.resume = resume;
    user.resumeFileName = resumeFileName || 'resume.pdf';
    user.resumeFileType = resumeFileType || 'application/pdf';

    await user.save();

    res.status(200).json({
      success: true,
      message: 'Resume uploaded successfully',
      data: {
        resume: user.resume,
        resumeFileName: user.resumeFileName,
        resumeFileType: user.resumeFileType
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Apply for a job
// @route   POST /api/users/:id/apply/:jobId
// @access  Private
exports.applyForJob = async (req, res) => {
  try {
    // Make sure user is applying with their own profile
    if (req.user.id !== req.params.id) {
      return res.status(401).json({ success: false, message: 'Not authorized to apply with this profile' });
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: 'Job not found' });
    }

    // Check if user already applied
    const alreadyApplied = job.applicants.find(
      (applicant) => applicant.user.toString() === req.params.id
    );

    if (alreadyApplied) {
      return res.status(400).json({ success: false, message: 'Already applied for this job' });
    }

    // Add user to job applicants
    job.applicants.push({
      user: req.params.id,
      status: 'pending',
      appliedAt: Date.now(),
    });

    await job.save();

    res.status(200).json({
      success: true,
      message: 'Successfully applied for job',
      data: job,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};