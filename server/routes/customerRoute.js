// routes/customerRoute.js
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Customer = require('../models/Customer');
const Job = require('../models/Job');
const ApplyJob = require('../models/ApplyJob');
const Labour = require('../models/Labour');
const News = require('../models/News');
const Enquiry = require('../models/Enquiry');

// Route: POST /api/customer/register
router.post('/register', async (req, res) => {
    try {
        console.log('Customer Registration Data:', req.body);
        const {
            name, gender, address, country, state, city,
            contactno, emailaddress, password, companyName
        } = req.body;

        // Check if already exists
        const existing = await Customer.findOne({ emailaddress });
        if (existing) return res.status(400).json({ message: 'Customer already exists' });

        const newCustomer = new Customer({
            name,
            gender,
            address,
            country,
            state,
            city,
            contactno,
            emailaddress,
            password, // plain text (as per request)
            companyName
        });

        await newCustomer.save();
        res.status(201).json({ message: 'Customer registered successfully' });
    } catch (err) {
        console.error('Customer Register Error:', err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update customer
router.put('/:id', async (req, res) => {
  try {
    const updatedCustomer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedCustomer);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update customer' });
  }
});
// Get all customers
router.get('/', async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch customers' });
  }
});

// Delete customer
router.delete('/:id', async (req, res) => {
  try {
    await Customer.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Customer deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete customer' });
  }
});

// Toggle status
router.patch('/:id/status', async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    customer.status = customer.status === 'active' ? 'inactive' : 'active';
    await customer.save();
    res.status(200).json({ message: 'Status updated', status: customer.status });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update status' });
  }
});




//Job 
router.get('/labour/dashboard/:id', async (req, res) => {
  const labourId = req.params.id;

  try {
    const totalJobs = await ApplyJob.countDocuments({ 'applicantId':labourId });
    const activeJobs = await ApplyJob.countDocuments({ 'applicantId':labourId, status: 'Accepted' });
    const messages = await News.countDocuments();

    const recentJobs = await Job.find()
      .sort({ createdAt: -1 })
      .limit(5)
      // Assuming jobId is referenced

    res.json({
      totalJobs,
      activeJobs,
      messages,
      recentJobs: recentJobs.map(item => ({
        title: item.title || '',
        location: item.location || '',
        createdAt: item.createdAt || '',
        status: item.status || ''
      }))
    });
  } catch (error) {
    console.error('Labour dashboard error:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Get jobs by provider
router.get('/jobprovider/dashboard/:id', async (req, res) => {
  const providerId = req.params.id;

  if (!providerId) {
    return res.status(400).json({ error: 'providerId is required' });
  }

  try {
    const totalJobs = await Job.countDocuments({ providerId });

    const totalApplicants = await Job.aggregate([
      {
        $match: { providerId: new mongoose.Types.ObjectId(providerId) }
      },
      {
        $group: {
          _id: null,
          total: { $sum: '$applicants' }
        }
      }
    ]);

    const pendingJobs = await Job.countDocuments({
      providerId,
      status: 'Pending'
    });

    const recentJobs = await Job.find({ providerId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title location createdAt applicants status');

    res.json({
      totalJobs,
      totalApplicants: totalApplicants[0]?.total || 0,
      pendingJobs,
      recentJobs
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});

// Add new job
router.post('/jobs/', async (req, res) => {
  try {
    console.log(req.body);
    const job = await Job.create(req.body);
    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (err) {
    res.status(500).json({ message: 'Failed to post job' });
  }
});

// Route to get jobs by provider ID
router.get('/jobs/provider/:providerId', async (req, res) => {
  try {
    const { providerId } = req.params;

    const jobs = await Job.find({ providerId });

    res.status(200).json(jobs);
  } catch (error) {
    console.error('Error fetching jobs by provider ID:', error);
    res.status(500).json({ message: 'Server error while fetching jobs' });
  }
});
// Apply for a job
router.post('/:id/apply', async (req, res) => {
  const { customerId } = req.body;

  try {
    const job = await Job.findById(req.params.id);

    if (!job) return res.status(404).json({ message: 'Job not found' });

    // Prevent duplicate application
    if (job.applicants.includes(customerId)) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    job.applicants.push(customerId);
    await job.save();

    res.json({ message: 'Applied successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error applying for job' });
  }
});

// Edit job
router.put('/jobs/:id', async (req, res) => {
  try {
    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update job' });
  }
});

// Delete job
router.delete('/jobs/:id', async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete job' });
  }
});

// Admin activates job
router.patch('/jobs/:id/activate', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    job.status = 'Active';
    await job.save();
    res.json({ message: 'Job activated', status: job.status });
  } catch (err) {
    res.status(500).json({ message: 'Failed to activate job' });
  }
});
// Get all jobs
router.get('/jobs', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
});

// Route: GET /api/customer/applied-jobs/:customerId
router.get('/applied-jobs/:customerId', async (req, res) => {
  try {
    const applications = await ApplyJob.find({ customerId: req.params.customerId });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});


// POST: Apply for a job
router.post('/jobs/:jobId/apply', async (req, res) => {
  const { jobId } = req.params;
  const { customerId } = req.body;

  if (!customerId) {
    return res.status(400).json({ message: 'customerId is required' });
  }

  try {
    // Check if already applied
    const alreadyApplied = await ApplyJob.findOne({ customerId, jobId });
    if (alreadyApplied) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Create new application
    const application = new ApplyJob({ "applicantId": customerId, jobId });
    await application.save();

    res.status(200).json({ message: 'Job application submitted successfully' });
  } catch (error) {
    console.error('Error applying for job:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/applied-jobs/:customerId', async (req, res) => {
  try {
    const applications = await ApplyJob.find({ customerId: req.params.customerId });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// GET: Applications for all jobs posted by this provider
router.get('/my-applications/:providerId', async (req, res) => {
  const { providerId } = req.params;
  try {
    // Get jobs posted by this provider
    const jobs = await Job.find({ 'providerId': providerId });

    const jobIds = jobs.map(job => job._id.toString());

    // Get applications on those jobs
    const applications = await ApplyJob.find({ jobId: { $in: jobIds } });

    // Enrich application with job + user info
    const detailedApps = await Promise.all(applications.map(async app => {
      console.log(jobs);
      const job = jobs.find(j => j._id.toString() === app.jobId.toString());
      const user = await Labour.findById(app.applicantId);
      console.log(job);
      return {
        id: app._id,
        name: user?.name || 'Unknown',
        jobTitle: job?.title || 'Unknown',
        location: job?.location || 'Unknown',
        appliedOn: new Date(app.appliedAt).toISOString().slice(0, 10),
        status: app.status, // Or save/manage status in ApplyJob later
      };
    }));

    res.json(detailedApps);
  } catch (err) {
    console.error('Error fetching applications:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/reject-application/:id', async (req, res) => {
  try {
    await ApplyJob.findByIdAndDelete(req.params.id);
    res.json({ message: 'Application rejected successfully' });
  } catch (err) {
    console.error('Error rejecting application:', err);
    res.status(500).json({ message: 'Server error' });
  }
});
router.get('/application-details/:id', async (req, res) => {
  try {
    const application = await ApplyJob.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });

    const job = await Job.findById(application.jobId);
    const user = await Labour.findById(application.applicantId); // Make sure it's `applicantId` in ApplyJob schema
    console.log(user);
    res.json({
      name: user?.name || 'Unknown',
      email: user?.emailaddress || 'N/A',
      jobTitle: job?.title || 'Unknown',
      location: job?.location || 'Unknown',
      appliedOn: new Date(application.appliedAt).toISOString().slice(0, 10),
      status: 'Under Review'
    });
  } catch (err) {
    console.error('Error fetching application details:', err);
    res.status(500).json({ message: 'Server error' });
  }
});



// PUT /api/customer/application/accept/:id
router.put('/application/accept/:id', async (req, res) => {
  try {
    const application = await ApplyJob.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });

    application.status = 'Accepted';
    await application.save();

    res.json({ message: 'Application accepted', status: 'Accepted' });
  } catch (err) {
    console.error('Error accepting application:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/customer/application/accept/:id
router.put('/application/accept/:id', async (req, res) => {
  try {
    const application = await ApplyJob.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    application.status = 'Accepted';
    await application.save();

    res.json({ message: 'Application status updated', status: 'Accepted' });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: 'Server error' });
  }
});
// PUT /api/jobs/status/:id
router.put('/jobs/status/:id', async (req, res) => {
  try {
    const jobId = req.params.id;
    const { status } = req.body;

    if (!['Active', 'Deactive'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const job = await Job.findByIdAndUpdate(
      jobId,
      { status },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json({ message: 'Job status updated successfully', job });
  } catch (err) {
    console.error('Error updating job status:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});
router.get('/dashboard/stats', async (req, res) => {
  try {
    const totalLabours = await Labour.countDocuments();
    const totalCustomers = await Customer.countDocuments();
    // const pendingEnquiries = await Enquiry.countDocuments({ status: 'Pending' });
    const activeJobs = await Job.countDocuments({ status: 'Active' });

    const recentLabours = await Labour.find().sort({ createdAt: -1 }).limit(5);
    const recentCustomers = await Customer.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      totalLabours,
      totalCustomers,
      
      activeJobs,
      recentLabours,
      recentCustomers
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
});
// GET all news
router.get('/news', async (req, res) => {
  try {
    const news = await News.find().sort({ date: -1 });
    res.json(news);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new news
router.post('/news', async (req, res) => {
  const { title, content, date } = req.body;
  try {
    const newNews = new News({ title, content, date });
    await newNews.save();
    res.status(201).json(newNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT (edit) news
router.put('/news/:id', async (req, res) => {
  try {
    const updatedNews = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedNews);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE news
router.delete('/news/:id', async (req, res) => {
  try {
    await News.findByIdAndDelete(req.params.id);
    res.json({ message: 'News deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/jobprovider/dashboard?providerId=xxx
router.get('/jobprovider/dashboard/:id', async (req, res) => {
  const providerId = req.params.id;
  console.log(req.params)
  if (!providerId) {
    return res.status(400).json({ error: 'providerId is required' });
  }

  try {
    const totalJobs = await Job.countDocuments({ providerId });
    const totalApplicants = await Job.aggregate([
      { $match: { providerId: require('mongoose').Types.ObjectId(providerId) } },
      { $group: { _id: null, total: { $sum: '$applicants' } } }
    ]);

    const pendingJobs = await Job.countDocuments({ providerId, status: 'Pending' });

    const recentJobs = await Job.find({ providerId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title location createdAt applicants status');

    res.json({
      totalJobs,
      totalApplicants: totalApplicants[0]?.total || 0,
      pendingJobs,
      recentJobs
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
  }
});



// Submit an enquiry
router.post('/enquiry/submit', async (req, res) => {
  try {
    const { message, userId, role } = req.body;
    console.log(req.body);
    if (!message || !userId || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const enquiry = new Enquiry({ message, "submittedBy":userId, role });
    await enquiry.save();

    res.status(201).json({ message: 'Enquiry submitted successfully', enquiry });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server Error' });
  }
});

// View all enquiries by a specific user (labour or customer)
router.get('/enquiry/user/:id', async (req, res) => {
  const userId = req.params.id;
  try {
    const enquiries = await Enquiry.find({ submittedBy: userId }).sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// GET all enquiries (Admin)
router.get('/enquiry/all', async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json(enquiries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch enquiries' });
  }
});

// DELETE an enquiry by ID (Admin)
router.delete('/enquiry/:id', async (req, res) => {
  try {
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Enquiry not found' });
    res.json({ message: 'Enquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete enquiry' });
  }
});

// UPDATE enquiry status by ID (Admin)
router.put('/enquiry/status/:id', async (req, res) => {
  const { status } = req.body;

  try {
    const updated = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: 'Enquiry not found' });
    res.json({ message: 'Status updated successfully', updated });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update status' });
  }
});

// View single enquiry by ID
router.get('/enquiry/:id', async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return res.status(404).json({ error: 'Enquiry not found' });

    res.json(enquiry);
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

// Delete enquiry by ID
router.delete('/enquiry/:id', async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ error: 'Enquiry not found' });

    res.json({ message: 'Enquiry deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});





module.exports = router;
