import React, { useState, useEffect } from 'react';
import CustSidebar from '../Components/CustSidebar';
import CustTopbar from '../Components/CustTopbar';
import axios from 'axios';
import JobProviderSidebar from '../Components/JobProviderSidebar';
import JobProviderTopbar from '../Components/JobProviderTopbar';

const CustomerEnquiry = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const userId = localStorage.getItem('userId');
  const role = localStorage.getItem('role'); // 'Customer'

  // Fetch user's enquiries
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/customer/enquiry/user/${userId}`);
      setMessages(res.data);
    } catch (error) {
      console.error('Error fetching enquiries:', error);
    }
  };

  useEffect(() => {
    if (userId) fetchEnquiries();
  }, [userId]);

  // Handle new enquiry submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await axios.post('http://localhost:5000/api/customer/enquiry/submit', {
        message: newMessage,
        userId,
        role,
      });
      setNewMessage('');
      fetchEnquiries();
    } catch (error) {
      console.error('Error submitting enquiry:', error);
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this enquiry?')) return;
    try {
      await axios.delete(`http://localhost:5000/api/customer/enquiry/${id}`);
      setMessages(prev => prev.filter(msg => msg._id !== id));
    } catch (error) {
      console.error('Error deleting enquiry:', error);
    }
  };

  return (
    <div className="d-flex">
      <JobProviderSidebar />

      <div className="flex-grow-1">
        <JobProviderTopbar />

        <div className="container-fluid p-4">
          <h1 className="h4 mb-4 text-gray-800">My Enquiries</h1>

          <div className="card shadow mb-4">
            <div className="card-header bg-primary text-white">Submit a New Enquiry</div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Type your enquiry here..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    required
                  ></textarea>
                </div>
                <button className="btn btn-success" type="submit">
                  Submit
                </button>
              </form>
            </div>
          </div>

          <div className="card shadow">
            <div className="card-header">Previous Enquiries</div>
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.length > 0 ? (
                    messages.map((msg) => (
                      <tr key={msg._id}>
                        <td>{msg.message}</td>
                        <td>
                          <span className={`badge ${msg.status === 'Pending' ? 'bg-warning' : 'bg-success'} text-white`}>
                            {msg.status}
                          </span>
                        </td>
                        <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button className="btn btn-sm btn-danger" onClick={() => handleDelete(msg._id)}>
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">No enquiries found.</td>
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

export default CustomerEnquiry;
