import React, { useEffect, useState } from 'react';
import CustSidebar from '../Components/CustSidebar';
import CustTopbar from '../Components/CustTopbar';
import axios from 'axios';

const CustDashboard = () => {
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    messages: 0,
    recentJobs: [],
  });

  const labourId = localStorage.getItem('userId'); // or however you manage login

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/customer/labour/dashboard/${labourId}`);
        setStats(res.data);
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      }
    };

    fetchData();
  }, [labourId]);

  return (
    <div className="d-flex">
      <CustSidebar />

      <div className="flex-grow-1">
        <CustTopbar />

        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">Welcome, Labour!</h1>

          <div className="row">
            {[
              { label: 'Total Jobs Applied', value: stats.totalJobs, color: 'primary' },
              { label: 'Accepted Jobs', value: stats.activeJobs, color: 'success' },
              { label: 'News', value: stats.messages, color: 'info' }
            ].map((item, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <div className={`card shadow border-left-${item.color} py-2`}>
                  <div className="card-body">
                    <div className={`text-xs font-weight-bold text-${item.color} text-uppercase mb-1`}>
                      {item.label}
                    </div>
                    <div className="h5 mb-0 font-weight-bold text-gray-800">{item.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Jobs Table */}
          <div className="card shadow mt-4">
            <div className="card-header">
              <h6 className="m-0 font-weight-bold text-primary">Recent Jobs Applied</h6>
            </div>
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Location</th>
                    <th>Applied On</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentJobs.length > 0 ? (
                    stats.recentJobs.map((job, index) => (
                      <tr key={index}>
                        <td>{job.title}</td>
                        <td>{job.location}</td>
                        <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                        <td>
                          <span className={`badge bg-${job.status === 'Active' ? 'success' : 'secondary'} text-white`}>
                            {job.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">No recent job applications</td>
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

export default CustDashboard;
