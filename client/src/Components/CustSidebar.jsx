import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const CustSidebar = () => {
  const validateUser = () => {
       const role =localStorage.getItem('role');
       const userId =localStorage.getItem('userId');
       if (!role || !userId) {
         window.location.href = '/';
       } else if (role !== 'labour') {
         window.location.href = '/';
       }
     }
     useEffect(() => { 
       validateUser();
     }, []);
  return (
    <div className="bg-dark text-white p-3 vh-100" style={{ width: '250px' }}>
      <h4 className="mb-4">Customer Panel</h4>
      <ul className="nav flex-column">
          <li className={`nav-item mb-2`}>
                  <Link className="nav-link text-white" to="/">
                    <i className="fas fa-Home"></i> Home
                  </Link>
                </li>
        <li className="nav-item mb-2">

          <Link className="nav-link text-white" to="/labour">
            <i className="fas fa-tachometer-alt"></i> Dashboard
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/labour/jobs">
            <i className="fas fa-briefcase"></i> My Jobs
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/labour/messages">
            <i className="fas fa-envelope"></i> Messages
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/labour/news">
           <i class="fa-solid fa-newspaper"></i> News
          </Link>
        </li>
        <li className="nav-item mb-2">
          <Link className="nav-link text-white" to="/labour/profile">
            <i className="fas fa-user"></i> Profile
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default CustSidebar;
