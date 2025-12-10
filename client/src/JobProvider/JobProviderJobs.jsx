import React, { useState, useEffect } from 'react';
import JobProviderSidebar from '../Components/JobProviderSidebar';
import JobProviderTopbar from '../Components/JobProviderTopbar';
import axios from 'axios';

const JobProviderJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({ title: '', location: '' });
  const [editingJobId, setEditingJobId] = useState(null);
  const providerId = localStorage.getItem('userId');

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/customer/jobs/provider/${providerId}`);
      setJobs(res.data);
    } catch (err) {
      console.error('Failed to fetch jobs:', err);
    }
  };

  const deleteJob = async (id) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await axios.delete(`http://localhost:5000/api/customer/jobs/${id}`);
        setJobs(jobs.filter((job) => job._id !== id));
      } catch (err) {
        console.error('Delete error:', err);
        alert('Failed to delete job');
      }
    }
  };

  const handleOpenModal = (job = null) => {
    if (job) {
      setFormData({ title: job.title, location: job.location });
      setEditingJobId(job._id);
      setIsEditMode(true);
    } else {
      setFormData({ title: '', location: '' });
      setEditingJobId(null);
      setIsEditMode(false);
    }
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setFormData({ title: '', location: '' });
    setEditingJobId(null);
    setIsEditMode(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      if (isEditMode) {
        await axios.put(`http://localhost:5000/api/customer/jobs/${editingJobId}`, formData);
      } else {
        await axios.post(`http://localhost:5000/api/customer/jobs/`, {
          ...formData,
          providerId,
          applicants: 0,
          status: 'Deactive',
        });
      }
      fetchJobs();
      handleCloseModal();
    } catch (err) {
      console.error('Submit error:', err);
      alert('Failed to save job');
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="d-flex">
      <JobProviderSidebar />
      <div className="flex-grow-1">
        <JobProviderTopbar />
        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h4 text-gray-800">Manage Jobs</h1>
            <button className="btn btn-primary" onClick={() => handleOpenModal()}>
              <i className="fas fa-plus"></i> Post New Job
            </button>
          </div>

          <div className="card shadow">
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Posted On</th>
                    <th>Applicants</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length > 0 ? (
                    jobs.map((job) => (
                      <tr key={job._id}>
                        <td>{job.title}</td>
                        <td>{job.location}</td>
                        <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                        <td>{job.applicants}</td>
                        <td>
                          <span
                            className={`badge ${
                              job.status === 'Active' ? 'bg-success' : 'bg-secondary'
                            } text-white`}
                          >
                            {job.status}
                          </span>
                        </td>
                        <td>
                          <button
                            onClick={() => handleOpenModal(job)}
                            className="btn btn-sm btn-info me-2"
                          >
                            <i className="fas fa-edit"></i> Edit
                          </button>
                          <button
                            onClick={() => deleteJob(job._id)}
                            className="btn btn-sm btn-danger"
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No jobs posted yet
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Modal */}
          {modalOpen && (
            <div className="modal d-block" tabIndex="-1">
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      {isEditMode ? 'Edit Job' : 'Post New Job'}
                    </h5>
                    <button type="button" className="btn-close" onClick={handleCloseModal}></button>
                  </div>
                  <div className="modal-body">
                    <div className="mb-3">
                      <label className="form-label">Job Title</label>
                      <input
                        type="text"
                        className="form-control"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Location</label>
                      <input
                        type="text"
                        className="form-control"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={handleCloseModal}>
                      Cancel
                    </button>
                    <button className="btn btn-primary" onClick={handleSubmit}>
                      {isEditMode ? 'Update Job' : 'Post Job'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Modal Backdrop */}
          {modalOpen && <div className="modal-backdrop fade show"></div>}
        </div>
      </div>
    </div>
  );
};

export default JobProviderJobs;
