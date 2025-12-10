import React, { useState, useEffect } from 'react';
import CustSidebar from '../Components/CustSidebar';
import CustTopbar from '../Components/CustTopbar';
import axios from 'axios';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const customerId = localStorage.getItem('userId');

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customer/jobs');
      setJobs(res.data);
    } catch (err) {
      console.error('Error fetching jobs:', err);
    }
  };

  // Fetch applied jobs for this customer
  const fetchAppliedJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/customer/applied-jobs/${customerId}`);
      const appliedJobIds = res.data.map(application => application.jobId);
      setAppliedJobs(appliedJobIds);
    } catch (err) {
      console.error('Error fetching applied jobs:', err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchAppliedJobs();
  }, []);

  const applyForJob = async (jobId) => {
    try {
      console.log(`http://localhost:5000/api/customer/jobs/${jobId}/apply`);
      const res = await axios.post(`http://localhost:5000/api/customer/jobs/${jobId}/apply`, {
        customerId,
      });
      alert(res.data.message || 'Applied successfully');
      fetchAppliedJobs(); // update applied jobs after applying
    } catch (err) {
      console.error('Error applying for job:', err);
      alert(err.response?.data?.message || 'Failed to apply.');
    }
  };

  const hasApplied = (jobId) => {
    return appliedJobs.includes(jobId);
  };

  return (
    <div className="d-flex">
      <CustSidebar />
      <div className="flex-grow-1">
        <CustTopbar />

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h4 text-gray-800">Available Jobs</h1>
          </div>

          <div className="card shadow">
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Posted On</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length > 0 ? (
                    jobs.map(job => (
                      <tr key={job._id}>
                        <td>{job.title}</td>
                        <td>{job.location}</td>
                        <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge ${job.status === 'Active' ? 'bg-success' : 'bg-secondary'} text-white`}>
                            {job.status}
                          </span>
                        </td>
                        <td>
                          {job.status !== 'Active' ? (
                            <button className="btn btn-sm btn-secondary" disabled>Closed</button>
                          ) : hasApplied(job._id) ? (
                            <button className="btn btn-sm btn-warning" disabled>Already Applied</button>
                          ) : (
                            <button className="btn btn-sm btn-success" onClick={() => applyForJob(job._id)}>
                              <i className="fas fa-paper-plane"></i> Apply
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">No jobs available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
