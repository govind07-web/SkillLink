// src/Components/Admin/Sidebar.jsx
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

   const validateUser = () => {
        const role =localStorage.getItem('role');
        const userId =localStorage.getItem('userId');
        if (!role || !userId) {
          window.location.href = '/';
        } else if (role !== 'admin') {
          window.location.href = '/';
        }
      }
      useEffect(() => { 
        validateUser();
      }, []);

  return (
    <div className="sidebar bg-dark text-white" style={{ width: '250px', minHeight: '100vh' }}>
      <div className="p-3">
        <h4 className="text-center mb-4">Recruitiz Admin</h4>
        <ul className="nav flex-column">
      <li className={`nav-item mb-2 `}>
              <Link className="nav-link text-white" to="/">
                <i className="fas fa-Home"></i> Home
              </Link>
            </li>
          <li className="nav-item">
            <Link 
              to="/admin/" 
              className={`nav-link ${location.pathname === '/admin/' ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-tachometer-alt me-2"></i> Dashboard
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/admin/customers" 
              className={`nav-link ${location.pathname.includes('/admin/customers') ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-building me-2"></i> Customers
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/admin/jobseekers" 
              className={`nav-link ${location.pathname.includes('/admin/jobseekers') ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-user-tie me-2"></i> Jobseekers
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              to="/admin/jobs" 
              className={`nav-link ${location.pathname.includes('/admin/jobs') ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-user-tie me-2"></i> Jobs
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/admin/news" 
              className={`nav-link ${location.pathname.includes('/admin/news') ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-newspaper me-2"></i> News & Events
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/admin/enquiries" 
              className={`nav-link ${location.pathname.includes('/admin/enquiries') ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-question-circle me-2"></i> Enquiries
            </Link>
          </li>

          <li className="nav-item">
            <Link 
              to="/admin/settings" 
              className={`nav-link ${location.pathname.includes('/admin/settings') ? 'active bg-primary text-white' : 'text-white'}`}
            >
              <i className="fas fa-cog me-2"></i> Settings
            </Link>
          </li>

        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
