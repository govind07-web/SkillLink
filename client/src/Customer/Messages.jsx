import React, { useState, useEffect } from 'react';
import CustSidebar from '../Components/CustSidebar';
import CustTopbar from '../Components/CustTopbar';
import axios from 'axios';

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const userId = localStorage.getItem('userId');
  const role = localStorage.getItem('role'); // 'Customer' or 'Labour'

  // Fetch enquiries on mount
  const fetchEnquiries = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/customer/enquiry/user/${userId}`);
      setMessages(res.data);
    } catch (error) {
      console.error('Failed to fetch enquiries', error);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchEnquiries();
    }
  }, [userId]);

  // Submit a new enquiry
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      const res = await axios.post('http://localhost:5000/api/customer/enquiry/submit', {
        message: newMessage,
        userId,
        role,
      });
      setNewMessage('');
      fetchEnquiries(); // Refresh list
    } catch (error) {
      console.error('Failed to submit enquiry', error);
    }
  };

  // Delete enquiry
  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this enquiry?');
    if (!confirm) return;

    try {
      await axios.delete(`http://localhost:5000/api/customer/enquiry/${id}`);
      setMessages(prev => prev.filter(msg => msg._id !== id));
    } catch (error) {
      console.error('Failed to delete enquiry', error);
    }
  };

  return (
    <div className="d-flex">
      <CustSidebar />

      <div className="flex-grow-1">
        <CustTopbar />

        <div className="container-fluid p-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h4 text-gray-800">My Enquiries</h1>
          </div>

          <div className="card shadow mb-4">
            <div className="card-header bg-primary text-white">
              Add New Enquiry
            </div>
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
                  Submit Enquiry
                </button>
              </form>
            </div>
          </div>

          <div className="card shadow">
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Actions</th>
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
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(msg._id)}
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">No enquiries found</td>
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

export default Messages;
