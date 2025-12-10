import React, { useState, useEffect } from 'react';
import JobProviderSidebar from '../Components/JobProviderSidebar';
import JobProviderTopbar from '../Components/JobProviderTopbar';
import { Link } from 'react-router-dom';

const JobProviderApplicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const providerId = localStorage.getItem('userId');

  useEffect(() => {
    const fetchApplicants = async () => {
      try {
        console.log(`http://localhost:5000/api/customer/my-applications/${providerId}`);
        const res = await fetch(`http://localhost:5000/api/customer/my-applications/${providerId}`);
        const data = await res.json();
        setApplicants(data);
      } catch (error) {
        console.error('Error fetching applicants:', error);
      }
    };

    fetchApplicants();
  }, [providerId]);

  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

  const rejectApplicant = async (applicationId) => {
    if (!window.confirm('Are you sure you want to reject this applicant?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/customer/reject-application/${applicationId}`, {
        method: 'DELETE',
      });

      const data = await res.json();
      alert(data.message || 'Applicant rejected.');
      setApplicants(prev => prev.map(app =>
        app.id === applicationId ? { ...app, status: 'Rejected' } : app
      ));
    } catch (err) {
      console.error('Error rejecting applicant:', err);
      alert('Failed to reject applicant.');
    }
  };

  const getStatusBadge = (status) => {
    const normalized = status?.toLowerCase();
    switch (normalized) {
      case 'accepted':
        return 'bg-success';
      case 'rejected':
        return 'bg-danger';
      case 'pending':
        return 'bg-warning text-dark';
      default:
        return 'bg-secondary';
    }
  };

  const formatStatus = (status) => {
    if (!status) return 'Unknown';
    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  };

  return (
    <div className="d-flex">
      {sidebarVisible && <JobProviderSidebar />}
      <div className="flex-grow-1">
        <JobProviderTopbar toggleSidebar={toggleSidebar} />

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h4 text-gray-800">Applicants for My Jobs</h1>
          </div>

          <div className="card shadow">
            <div className="card-body table-responsive">
              <table className="table table-bordered table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Applicant Name</th>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Applied On</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {applicants.length > 0 ? (
                    applicants.map((applicant, index) => (
                      <tr key={applicant.id}>
                        <td>{index + 1}</td>
                        <td>{applicant.name}</td>
                        <td>{applicant.jobTitle}</td>
                        <td>{applicant.location}</td>
                        <td>{applicant.appliedOn}</td>
                        <td>
                          <span className={`badge ${getStatusBadge(applicant.status)}`}>
                            {formatStatus(applicant.status)}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/jobprovider/applicants/view/${applicant.id}`}
                            className="btn btn-sm btn-info me-2"
                          >
                            <i className="fas fa-eye"></i> View
                          </Link>
                          {applicant.status?.toLowerCase() === 'pending' && (
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => rejectApplicant(applicant.id)}
                            >
                              <i className="fas fa-times"></i> Reject
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">No applicants found</td>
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

export default JobProviderApplicants;
