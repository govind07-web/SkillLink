import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const JobProviderSidebar = () => {
  const location = useLocation();

  // Function to check if the current route is active
  const isActive = (path) => location.pathname === path ? 'active' : '';

  
    const validateUser = () => {
      const role =localStorage.getItem('role');
      const userId =localStorage.getItem('userId');
      if (!role || !userId) {
        window.location.href = '/';
      } else if (role !== 'customer') {
        window.location.href = '/';
      }
    }
    useEffect(() => { 
      validateUser();
    }, []);

  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
      <h4 className="mb-4 text-center">Job Provider Panel</h4>
      <ul className="nav flex-column">
        {/* Dashboard Link */}
        <li className={`nav-item mb-2 ${isActive('/')}`}>
          <Link className="nav-link text-white" to="/">
            <i className="fas fa-Home"></i> Home
          </Link>
        </li>
        <li className={`nav-item mb-2 ${isActive('/jobprovider')}`}>
          <Link className="nav-link text-white" to="/jobprovider">
            <i className="fas fa-tachometer-alt"></i> Dashboard
          </Link>
        </li>

        {/* Manage Jobs Link */}
        <li className={`nav-item mb-2 ${isActive('/jobprovider/jobs')}`}>
          <Link className="nav-link text-white" to="/jobprovider/jobs">
            <i className="fas fa-briefcase"></i> Manage Jobs
          </Link>
        </li>

        {/* Applicants Link */}
        <li className={`nav-item mb-2 ${isActive('/jobprovider/applicants')}`}>
          <Link className="nav-link text-white" to="/jobprovider/applicants">
            <i className="fas fa-users"></i> Applicants
          </Link>
        </li>
        {/* Applicants Link */}
        <li className={`nav-item mb-2 ${isActive('/jobprovider/enquiry')}`}>
          <Link className="nav-link text-white" to="/jobprovider/enquiry">
            <i class="fa-solid fa-circle-question"></i> Enquiry
          </Link>
        </li>

        {/* Profile Link */}
        <li className={`nav-item mb-2 ${isActive('/jobprovider/profile')}`}>
          <Link className="nav-link text-white" to="/jobprovider/profile">
            <i className="fas fa-user"></i> Profile
          </Link>
        </li>

       

        {/* Optional Collapsible Section for Extra Links */}
      
      </ul>
    </div>
  );
};

export default JobProviderSidebar;
