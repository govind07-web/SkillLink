import React from 'react';

const CustTopbar = () => {
  return (
    <nav className="navbar navbar-light bg-white shadow-sm px-4">
      <span className="navbar-brand mb-0 h5">Dashboard</span>
      <span className="text-muted">Job Seeker Panel</span>
      <button onClick={()=>{
        localStorage.removeItem('role');
        localStorage.removeItem('userId');
        window.location.href = '/';
      }} className='btn btn-outline-danger' >Logout</button>
    </nav>
  );
};

export default CustTopbar;
