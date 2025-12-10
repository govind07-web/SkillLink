import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../Components/Sidebar';
import Topbar from '../Components/Topbar';

const Adjobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customer/jobs'); // Adjust URL as per your backend
      setJobs(res.data);
    } catch (err) {
      console.error("Failed to fetch jobs", err);
    }
  };

  const toggleStatus = async (jobId, currentStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/customer/jobs/status/${jobId}`, {
        status: currentStatus === 'Active' ? 'Deactive' : 'Active',
      });
      fetchJobs(); // Refresh list
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Topbar />

        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">Manage Job Status</h1>

          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Jobs List</h6>
            </div>
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Company</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length > 0 ? (
                    jobs.map((job) => (
                      <tr key={job._id}>
                        <td>{job.title}</td>
                        <td>{job.company}</td>
                        <td>{job.location}</td>
                        <td>
                          <span className={`badge ${job.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                            {job.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className={`btn btn-sm ${job.status === 'Active' ? 'btn-danger' : 'btn-success'}`}
                            onClick={() => toggleStatus(job._id, job.status)}
                          >
                            {job.status === 'Active' ? 'Deactivate' : 'Activate'}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">No jobs found</td>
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

export default Adjobs;
