import React, { useEffect, useState } from 'react';
import Topbar from '../Components/Topbar';
import Sidebar from '../Components/Sidebar';
import axios from 'axios';

const AdminDashboard = () => {
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [stats, setStats] = useState({
    totalLabours: 0,
    totalCustomers: 0,
    pendingEnquiries: 0,
    activeJobs: 0,
    recentLabours: [],
    recentCustomers: [],
  });

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/customer/dashboard/stats');
        console.log(res);
        setStats(res.data);
      } catch (err) {
        console.error('Failed to load dashboard stats:', err);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="d-flex">
      {sidebarVisible && <Sidebar />}
      <div className="flex-grow-1">
        <Topbar toggleSidebar={toggleSidebar} />
        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">Admin Dashboard</h1>

          <div className="row">
            <DashboardCard icon="fa-hard-hat" title="Total Labours" count={stats.totalLabours} color="primary" />
            <DashboardCard icon="fa-users" title="Total Customers" count={stats.totalCustomers} color="success" />
            <DashboardCard icon="fa-question-circle" title="Pending Enquiries" count={stats.pendingEnquiries} color="info" />
            <DashboardCard icon="fa-briefcase" title="Active Jobs" count={stats.activeJobs} color="warning" />
          </div>

          <div className="row">
            <RecentTable title="Recent Labours" data={stats.recentLabours} type="labour" />
            <RecentTable title="Recent Customers" data={stats.recentCustomers} type="customer" />
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardCard = ({ icon, title, count, color }) => (
  <div className="col-xl-3 col-md-6 mb-4">
    <div className={`card border-left-${color} shadow h-100 py-2`}>
      <div className="card-body">
        <div className="row no-gutters align-items-center">
          <div className="col mr-2">
            <div className={`text-xs font-weight-bold text-${color} text-uppercase mb-1`}>
              {title}
            </div>
            <div className="h5 mb-0 font-weight-bold text-gray-800">{count}</div>
          </div>
          <div className="col-auto">
            <i className={`fas ${icon} fa-2x text-gray-300`}></i>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const RecentTable = ({ title, data, type }) => (
  <div className="col-lg-6 mb-4">
    <div className="card shadow mb-4">
      <div className="card-header py-3">
        <h6 className="m-0 font-weight-bold text-primary">{title}</h6>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Name</th>
                <th>{type === 'labour' ? 'Experience' : 'Company'}</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.length ? (
                data.map((item, index) => (
                  <tr key={index}>
                    <td>{item.name}</td>
                    <td>{type === 'labour' ? item.exparea +"Years" : item.companyName}</td>
                    <td>{item.city}</td>
                    <td>
                      <button className="btn btn-sm btn-primary">View</button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">No records found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export default AdminDashboard;
