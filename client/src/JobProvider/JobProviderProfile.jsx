import React, { useState, useEffect } from 'react';
import axios from 'axios';
import JobProviderSidebar from '../Components/JobProviderSidebar';
import JobProviderTopbar from '../Components/JobProviderTopbar';

const JobProviderProfile = () => {
  const [profile, setProfile] = useState({
    name: '',
    emailaddress: '',
    contactno: '',
    companyName: '',
    city: '',
  });

  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Replace this with the actual user ID from localStorage or auth
    const idFromStorage = localStorage.getItem('userId'); // Store this at login
    if (idFromStorage) {
      setUserId(idFromStorage);
      fetchProfile(idFromStorage);
    }
  }, []);

  const fetchProfile = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/customer`);
      console.log(res);
      const user = res.data.find((item) => item._id === id);
      console.log(user);
      if (user) {
        setProfile({
          name: user.name,
          emailaddress: user.emailaddress,
          contactno: user.contactno,
          companyName: user.companyName,
          city: user.city,
        });
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/customer/${userId}`, profile);
      alert('Profile updated successfully!');
    } catch (err) {
      console.error('Error updating profile:', err);
      alert('Failed to update profile');
    }
  };

  return (
    <div className="d-flex">
      <JobProviderSidebar />
      <div className="flex-grow-1">
        <JobProviderTopbar />

        <div className="container-fluid p-4">
          <h1 className="h4 text-gray-800 mb-4">My Profile</h1>

          <div className="card shadow p-4">
            <form onSubmit={handleSubmit}>
              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="emailaddress"
                    value={profile.emailaddress}
                    onChange={handleChange}
                    required
                    disabled // Typically, email is not editable
                  />
                </div>
              </div>

              <div className="row mb-3">
                <div className="col-md-6">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    name="contactno"
                    value={profile.contactno}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label">Company</label>
                  <input
                    type="text"
                    className="form-control"
                    name="companyName"
                    value={profile.companyName}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  name="city"
                  value={profile.city}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobProviderProfile;
