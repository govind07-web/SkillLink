import React, { useEffect, useState } from 'react';
import Sidebar from '../Components/Sidebar';
import Topbar from '../Components/Topbar';
import axios from 'axios';

const Enquiries = () => {
  const [enquiries, setEnquiries] = useState([]);

  // Fetch all enquiries from API
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/customer/enquiry/all');
      console.log(res);
      setEnquiries(res.data);
    } catch (err) {
      console.error('Failed to load enquiries:', err);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this enquiry?');
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/api/customer/enquiry/${id}`);
      setEnquiries(prev => prev.filter(enq => enq._id !== id));
    } catch (err) {
      console.error('Delete failed:', err);
    }
  };

  const handleStatusToggle = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Resolved' : 'Pending';
    try {
      await axios.put(`http://localhost:5000/api/customer/enquiry/status/${id}`, { status: newStatus });
      fetchEnquiries(); // Refresh list
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Topbar />

        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">All User Enquiries</h1>

          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">Enquiry List</h6>
            </div>
            <div className="card-body table-responsive">
              <table className="table table-bordered align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {enquiries.length > 0 ? (
                    enquiries.map((enq) => (
                      <tr key={enq._id}>
                        <td>{enq.name || 'N/A'}</td>
                        <td>{enq.email || 'N/A'}</td>
                        <td>{enq.phone || 'N/A'}</td>
                        <td>{enq.message}</td>
                        <td>
                          <span
                            className={`badge ${enq.status === 'Pending' ? 'bg-warning' : 'bg-success'} text-white`}
                            style={{ cursor: 'pointer' }}
                            onClick={() => handleStatusToggle(enq._id, enq.status)}
                          >
                            {enq.status}
                          </span>
                        </td>
                        <td>{new Date(enq.createdAt).toLocaleDateString()}</td>
                        <td className="d-flex gap-2">
                          <a className="btn btn-sm btn-info" href={`tel:${enq.phone}`}>
                            <i className="fas fa-phone"></i>
                          </a>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(enq._id)}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">No enquiries available.</td>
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

export default Enquiries;
