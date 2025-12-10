import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import JobProviderSidebar from '../Components/JobProviderSidebar';
import JobProviderTopbar from '../Components/JobProviderTopbar';

const JobProviderApplicantView = () => {
  const { id } = useParams(); // Application ID
  const navigate = useNavigate();
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [error, setError] = useState(null);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  // Fetch application data
  const fetchApplicant = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/customer/application-details/${id}`);
      if (!res.ok) throw new Error('Failed to fetch application');
      const data = await res.json();
      setApplication(data);
    } catch (err) {
      console.error(err);
      setError('Unable to fetch application details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplicant();
  }, [id]);

  // Accept application
  const handleAccept = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/customer/application/accept/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!res.ok) throw new Error('Failed to accept application');
      const updated = await res.json();

      setApplication((prev) => ({
        ...prev,
        status: updated.status,
      }));

      alert('Application accepted successfully!');
    } catch (err) {
      console.error(err);
      alert('Failed to accept application.');
    }
  };

  // Determine badge color
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Accepted':
        return 'bg-success';
      case 'Rejected':
        return 'bg-danger';
      case 'Pending':
      default:
        return 'bg-warning text-dark';
    }
  };

  // Loading / Error / No Data States
  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-danger">{error}</div>;
  if (!application) return <div className="p-4 text-muted">No application found.</div>;

  return (
    <div className="d-flex">
      {sidebarVisible && <JobProviderSidebar />}
      <div className="flex-grow-1">
        <JobProviderTopbar toggleSidebar={toggleSidebar} />

        <div className="container p-4">
          <h2 className="mb-4">Application Details</h2>

          <div className="card shadow-sm p-4">
            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Applicant Name:</strong> {application.name}
              </div>
              <div className="col-md-6">
                <strong>Email:</strong> {application.email || 'N/A'}
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Job Title:</strong> {application.jobTitle}
              </div>
              <div className="col-md-6">
                <strong>Location:</strong> {application.location}
              </div>
            </div>

            <div className="row mb-3">
              <div className="col-md-6">
                <strong>Applied On:</strong> {application.appliedOn}
              </div>
              <div className="col-md-6">
                <strong>Status:</strong>{' '}
                <span className={`badge ${getStatusBadge(application.status)}`}>
                  {application.status}
                </span>
              </div>
            </div>

            <div className="mt-4 d-flex gap-2">
              <button className="btn btn-secondary" onClick={() => navigate(-1)}>
                &larr; Back
              </button>
              {application.status !== 'Accepted' && (
                <button className="btn btn-success" onClick={handleAccept}>
                  Accept Application
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobProviderApplicantView;
