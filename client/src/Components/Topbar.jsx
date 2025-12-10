// src/Components/Admin/Topbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import u from '../assets/img/u.png'
const Topbar = ({ toggleSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Implement logout logic
    navigate('/admin/login');
  };

  return (
    <nav className="navbar navbar-expand navbar-light bg-white topbar mb-4 static-top shadow ">
       <button
         id="sidebarToggleTop"
         className="btn btn-link  rounded-circle me-3"
         onClick={toggleSidebar}
       >
         <i className="fa fa-bars"></i>
       </button>
 
       <ul className="navbar-nav ms-auto">
         <li className="nav-item dropdown no-arrow">
           <a
             className="nav-link dropdown-toggle"
             href="#"
             id="userDropdown"
             role="button"
             data-bs-toggle="dropdown"
             aria-haspopup="true"
             aria-expanded="false"
           >
             <span className="me-2 d-none d-lg-inline text-gray-600 small">
               Admin
             </span>
             <img
               className="img-profile rounded-circle"
               src={u}
               alt="Profile"
               width="30"
               height="30"
             />
           </a>
           <div
             className="dropdown-menu dropdown-menu-end shadow animated--grow-in"
             aria-labelledby="userDropdown"
           >
             <a className="dropdown-item" href="/jobprovider/profile">
               <i className="fas fa-user fa-sm fa-fw me-2 text-gray-400"></i> Profile
             </a>
             <a className="dropdown-item" href="/jobprovider/settings">
               <i className="fas fa-cogs fa-sm fa-fw me-2 text-gray-400"></i> Settings
             </a>
             <div className="dropdown-divider"></div>
             <Link className="dropdown-item" to={'/'} onClick={() => {
                localStorage.removeItem('role');
                 localStorage.removeItem('userId');  
             }}>
               <i className="fas fa-sign-out-alt fa-sm fa-fw me-2 text-gray-400"></i> Logout
             </Link>
           </div>
         </li>
       </ul>
     </nav>
  );
};

export default Topbar;