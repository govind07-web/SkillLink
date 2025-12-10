// src/Pages/Admin/Customers.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Modal, Button, Form } from 'react-bootstrap';
import Sidebar from '../Components/Sidebar';
import Topbar from '../Components/Topbar';
import axios from 'axios';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCustomer, setEditCustomer] = useState({
    _id: '',
    name: '',
    contactno: '',
    emailaddress: '',
    city: '',
    state: ''
  });

  const customersPerPage = 10;

  useEffect(() => {
    // Fetch customers from backend (replace mock data with API call)
    axios.get('http://localhost:5000/api/customer')
      .then((response) => {
        setCustomers(response.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the customers!", error);
      });
  }, []);

  // Handlers
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      axios.delete(`http://localhost:5000/api/customer/${id}`)
        .then(() => {
          setCustomers(customers.filter(customer => customer._id !== id));
        })
        .catch((err) => {
          console.error('Failed to delete customer:', err);
        });
    }
  };

  const handleToggleStatus = (id) => {
    const customer = customers.find(customer => customer._id === id);
    const updatedStatus = customer.status === 'active' ? 'inactive' : 'active';

    axios.put(`http://localhost:5000/api/customer/${id}`, { status: updatedStatus })
      .then(() => {
        setCustomers(prev =>
          prev.map(customer =>
            customer._id === id
              ? { ...customer, status: updatedStatus }
              : customer
          )
        );
      })
      .catch((err) => {
        console.error('Failed to toggle status:', err);
      });
  };

  const handleEdit = (customer) => {
    setEditCustomer(customer);
    setShowEditModal(true);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditCustomer(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`http://localhost:5000/api/customer/${editCustomer._id}`, editCustomer);
      setCustomers(prev =>
        prev.map(c => (c._id === res.data._id ? res.data : c))
      );
      setShowEditModal(false);
    } catch (err) {
      console.error('Update failed:', err);
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.contactno.includes(searchTerm) ||
    customer.emailaddress.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastCustomer = currentPage * customersPerPage;
  const indexOfFirstCustomer = indexOfLastCustomer - customersPerPage;
  const currentCustomers = filteredCustomers.slice(indexOfFirstCustomer, indexOfLastCustomer);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Topbar />

        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">Manage Customers</h1>

          <div className="card shadow mb-4">
            <div className="card-header py-3 d-flex justify-content-between align-items-center">
              <h6 className="m-0 font-weight-bold text-primary">Customer List</h6>
              <div className="input-group" style={{ width: '300px' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="input-group-append">
                  <button className="btn btn-primary" type="button">
                    <i className="fas fa-search"></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-bordered" width="100%" cellSpacing="0">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Contact No</th>
                      <th>Email</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Registered On</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentCustomers.length > 0 ? (
                      currentCustomers.map(customer => (
                        <tr key={customer._id}>
                          <td>{customer.name}</td>
                          <td>{customer.contactno}</td>
                          <td>{customer.emailaddress}</td>
                          <td>{customer.city}, {customer.state}</td>
                          <td>
                            <span className={`badge ${customer.status === 'active' ? 'badge-success' : 'badge-secondary'}`}>
                              {customer.status}
                            </span>
                          </td>
                          <td>{new Date(customer.createdAt).toLocaleDateString()}</td>
                          <td>
                            <button
                              className={`btn btn-sm mr-2 ${customer.status === 'active' ? 'btn-success' : 'btn-secondary'}`}
                              onClick={() => handleToggleStatus(customer._id)}
                            >
                              {customer.status === 'active' ? 'Active' : 'Inactive'}
                            </button>

                            <button
                              className="btn btn-sm btn-warning mr-2"
                              onClick={() => handleEdit(customer)}
                            >
                              <i className="fas fa-edit"></i> Edit
                            </button>

                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(customer._id)}
                            >
                              <i className="fas fa-trash"></i> Delete
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center">No customers found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {filteredCustomers.length > customersPerPage && (
                <nav>
                  <ul className="pagination justify-content-center">
                    {Array.from({ length: Math.ceil(filteredCustomers.length / customersPerPage) }).map((_, index) => (
                      <li key={index} className={`page-item ${currentPage === index + 1 ? 'active' : ''}`}>
                        <button onClick={() => paginate(index + 1)} className="page-link">
                          {index + 1}
                        </button>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Edit Customer Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Customer</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={editCustomer.name}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Contact No</Form.Label>
              <Form.Control
                type="text"
                name="contactno"
                value={editCustomer.contactno}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="emailaddress"
                value={editCustomer.emailaddress}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>City</Form.Label>
              <Form.Control
                type="text"
                name="city"
                value={editCustomer.city}
                onChange={handleInputChange}
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>State</Form.Label>
              <Form.Control
                type="text"
                name="state"
                value={editCustomer.state}
                onChange={handleInputChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleUpdate}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Customers;
