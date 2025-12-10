import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebar from '../Components/Sidebar';
import Topbar from '../Components/Topbar';

const Jobseekers = () => {
  const [jobseekers, setJobseekers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filterSkill, setFilterSkill] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [selectedJobseeker, setSelectedJobseeker] = useState(null);
  const [modalMode, setModalMode] = useState('view'); // 'view' or 'edit'
  const jobseekersPerPage = 10;

  useEffect(() => {
    fetchJobseekers();
  }, []);

  const fetchJobseekers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/labour/all');
      setJobseekers(res.data);
    } catch (err) {
      console.error('Error fetching jobseekers:', err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this jobseeker?')) {
      try {
        await axios.delete(`http://localhost:5000/api/labour/delete/${id}`);
        fetchJobseekers();
      } catch (err) {
        console.error('Delete error:', err);
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSelectedJobseeker(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/api/labour/update/${selectedJobseeker._id}`, selectedJobseeker);
      fetchJobseekers();
      setSelectedJobseeker(null);
    } catch (err) {
      console.error('Update error:', err);
    }
  };

  const filteredJobseekers = jobseekers.filter(js => {
    const matchesSearch =
      js.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      js.contactno.includes(searchTerm) ||
      js.exparea.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSkill = filterSkill
      ? js.exparea.toLowerCase().includes(filterSkill.toLowerCase())
      : true;

    const matchesLocation = filterLocation
      ? js.city.toLowerCase().includes(filterLocation.toLowerCase()) ||
        js.state.toLowerCase().includes(filterLocation.toLowerCase())
      : true;

    return matchesSearch && matchesSkill && matchesLocation;
  });

  const indexOfLast = currentPage * jobseekersPerPage;
  const indexOfFirst = indexOfLast - jobseekersPerPage;
  const currentJobseekers = filteredJobseekers.slice(indexOfFirst, indexOfLast);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const allSkills = [...new Set(jobseekers.flatMap(j => j.exparea?.split(', ') || []))];
  const allLocations = [...new Set(jobseekers.map(j => `${j.city}, ${j.state}`))];

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Topbar />
        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">Manage Jobseekers</h1>

          <div className="card shadow mb-4">
            <div className="card-header d-flex justify-content-between flex-wrap gap-2">
              <h6 className="m-0 font-weight-bold text-primary">Jobseeker List</h6>
              <div className="d-flex flex-wrap gap-2">
                <input
                  className="form-control"
                  style={{ width: '200px' }}
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select className="form-control" value={filterSkill} onChange={(e) => setFilterSkill(e.target.value)}>
                  <option value="">All Skills</option>
                  {allSkills.map(skill => <option key={skill}>{skill}</option>)}
                </select>
                <select className="form-control" value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)}>
                  <option value="">All Locations</option>
                  {allLocations.map(loc => <option key={loc}>{loc}</option>)}
                </select>
              </div>
            </div>

            <div className="card-body">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Gender</th>
                    <th>Contact No</th>
                    <th>Skills</th>
                    <th>Location</th>
                    <th>Registered On</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentJobseekers.map(js => (
                    <tr key={js._id}>
                      <td>{js.name}</td>
                      <td>{js.gender}</td>
                      <td>{js.contactno}</td>
                      <td>{js.exparea}</td>
                      <td>{js.city}, {js.state}</td>
                      <td>{new Date(js.createdAt).toISOString().slice(0, 10)}</td>
                      <td>
                        <button
                          className="btn btn-sm btn-info me-2"
                          onClick={() => { setModalMode('view'); setSelectedJobseeker(js); }}
                          data-bs-toggle="modal"
                          data-bs-target="#jobseekerModal"
                        >
                          View
                        </button>
                        <button
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => { setModalMode('edit'); setSelectedJobseeker(js); }}
                          data-bs-toggle="modal"
                          data-bs-target="#jobseekerModal"
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDelete(js._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              {filteredJobseekers.length > jobseekersPerPage && (
                <nav>
                  <ul className="pagination justify-content-center">
                    {Array.from({ length: Math.ceil(filteredJobseekers.length / jobseekersPerPage) }).map((_, idx) => (
                      <li key={idx} className={`page-item ${currentPage === idx + 1 ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => paginate(idx + 1)}>{idx + 1}</button>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal for View/Edit */}
      <div className="modal fade" id="jobseekerModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">
                {modalMode === 'view' ? 'Jobseeker Details' : 'Edit Jobseeker'}
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {selectedJobseeker && (
                <form>
                  <div className="row">
                    {['name', 'emailaddress', 'contactno', 'gender', 'exparea', 'address', 'city', 'state', 'country'].map((field, idx) => (
                      <div className="col-md-6 mb-3" key={idx}>
                        <label className="form-label">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                        {modalMode === 'view' ? (
                          <p>{selectedJobseeker[field]}</p>
                        ) : (
                          <input
                            type="text"
                            className="form-control"
                            name={field}
                            value={selectedJobseeker[field]}
                            onChange={handleInputChange}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </form>
              )}
            </div>
            <div className="modal-footer">
              {modalMode === 'edit' && (
                <button className="btn btn-success" onClick={handleUpdate} data-bs-dismiss="modal">Update</button>
              )}
              <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobseekers;
