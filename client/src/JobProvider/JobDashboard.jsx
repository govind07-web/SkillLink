import React, { useState, useEffect } from 'react';
import JobProviderSidebar from '../Components/JobProviderSidebar';
import JobProviderTopbar from '../Components/JobProviderTopbar';
import axios from 'axios';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const JobDashboard = () => {
  const [jobsCount, setJobsCount] = useState(0);
  const [applicantsCount, setApplicantsCount] = useState(0);
  const [pendingJobs, setPendingJobs] = useState(0);
  const [recentJobs, setRecentJobs] = useState([]);
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const id = localStorage.getItem('userId');
  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

  useEffect(() => {
    // Replace with your actual API endpoint
    axios.get(`http://localhost:5000/api/customer/jobprovider/dashboard/${id}`)
      .then(res => {
        const { totalJobs, totalApplicants, pendingJobs, recentJobs } = res.data;
        setJobsCount(totalJobs);
        setApplicantsCount(totalApplicants);
        setPendingJobs(pendingJobs);
        setRecentJobs(recentJobs);
      })
      .catch(err => console.log(err));
  }, []);

  const jobBarData = {
    labels: ['Total Jobs', 'Pending Jobs', 'Applicants'],
    datasets: [{
      label: 'Dashboard Overview',
      data: [jobsCount, pendingJobs, applicantsCount],
      backgroundColor: ['#4e73df', '#f6c23e', '#1cc88a']
    }]
  };

  const jobStatusData = {
    labels: ['Active', 'Closed', 'Pending'],
    datasets: [{
      label: 'Job Status Distribution',
      data: [
        recentJobs.filter(job => job.status === 'Active').length,
        recentJobs.filter(job => job.status === 'Closed').length,
        recentJobs.filter(job => job.status === 'Pending').length
      ],
      backgroundColor: ['#1cc88a', '#e74a3b', '#f6c23e']
    }]
  };

  return (
    <div className="d-flex">
      {sidebarVisible && <JobProviderSidebar />}

      <div className="flex-grow-1">
        <JobProviderTopbar toggleSidebar={toggleSidebar} />

        <div className="container-fluid p-4 scroll" style={{height:"90vh",overflow:"auto"}}>
          <h1 className="h4 text-gray-800 mb-4">Job Provider Dashboard</h1>

          <div className="row">
            {/* Card Metrics */}
            {[
              { title: 'Total Jobs Posted', count: jobsCount, icon: 'briefcase', color: 'primary' },
              { title: 'Total Applicants', count: applicantsCount, icon: 'users', color: 'success' },
              { title: 'Pending Jobs', count: pendingJobs, icon: 'clock', color: 'warning' }
            ].map((item, idx) => (
              <div className="col-xl-3 col-md-6 mb-4" key={idx}>
                <div className={`card border-left-${item.color} shadow h-100 py-2`}>
                  <div className="card-body">
                    <div className="row no-gutters align-items-center">
                      <div className="col mr-2">
                        <div className={`text-xs font-weight-bold text-${item.color} text-uppercase mb-1`}>
                          {item.title}
                        </div>
                        <div className="h5 mb-0 font-weight-bold text-gray-800">{item.count}</div>
                      </div>
                      <div className="col-auto">
                        <i className={`fas fa-${item.icon} fa-2x text-gray-300`}></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="row">
            <div className="col-lg-6 mb-4">
              <div className="card shadow">
                <div className="card-header bg-primary text-white">
                  Jobs & Applicants Overview
                </div>
                <div className="card-body">
                  <Bar data={jobBarData} />
                </div>
              </div>
            </div>

            <div className="col-lg-6 mb-4">
              <div className="card shadow">
                <div className="card-header bg-info text-white">
                  Job Status Distribution
                </div>
                <div className="card-body">
                  <Doughnut data={jobStatusData} />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Job Postings */}
          <div className="row">
            <div className="col-12">
              <div className="card shadow mb-4">
                <div className="card-header py-3">
                  <h6 className="m-0 font-weight-bold text-primary">Recent Job Postings</h6>
                </div>
                <div className="card-body table-responsive">
                  <table className="table table-bordered">
                    <thead>
                      <tr>
                        <th>Job Title</th>
                        <th>Location</th>
                        <th>Posted On</th>
                        <th>Applicants</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentJobs.map((job, index) => (
                        <tr key={index}>
                          <td>{job.title}</td>
                          <td>{job.location}</td>
                          <td>{new Date(job.createdAt).toLocaleDateString()}</td>
                          <td>{job.applicants}</td>
                          <td>{job.status}</td>
                        </tr>
                      ))}
                      {recentJobs.length === 0 && (
                        <tr><td colSpan="5" className="text-center">No job postings found</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobDashboard;
