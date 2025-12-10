import React, { useState, useEffect } from 'react';
import CustSidebar from '../Components/CustSidebar';
import CustTopbar from '../Components/CustTopbar';
import axios from 'axios';

const Profile = () => {
  const userId = localStorage.getItem('userId');
  const [profile, setProfile] = useState({
    name: '',
    gender: '',
    address: '',
    country: '',
    state: '',
    city: '',
    contactno: '',
    emailaddress: '',
    exparea: ''
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        console.log(`http://localhost:5000/api/labour/${userId}`);
        const res = await axios.get(`http://localhost:5000/api/labour/${userId}`);
        setProfile(res.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };

    if (userId) {
      fetchProfile();
    }
  }, [userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5000/api/labour/${userId}`, profile);
      alert('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <div className="d-flex">
      <CustSidebar />

      <div className="flex-grow-1">
        <CustTopbar />

        <div className="container-fluid p-4">

          <h1 className="h4 text-gray-800">Profile</h1>
          <div className="card shadow w-75 mx-auto">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="name" value={profile.name} onChange={handleChange} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Gender</label>
                    <select className="form-control" name="gender" value={profile.gender} onChange={handleChange}>
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" name="emailaddress" value={profile.emailaddress} onChange={handleChange} readOnly />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Phone</label>
                    <input type="text" className="form-control" name="contactno" value={profile.contactno} onChange={handleChange} />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Address</label>
                    <input type="text" className="form-control" name="address" value={profile.address} onChange={handleChange} />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Country</label>
                    <input type="text" className="form-control" name="country" value={profile.country} onChange={handleChange} />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">State</label>
                    <input type="text" className="form-control" name="state" value={profile.state} onChange={handleChange} />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label">City</label>
                    <input type="text" className="form-control" name="city" value={profile.city} onChange={handleChange} />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Skills / Experience Area</label>
                    <input type="text" className="form-control" name="exparea" value={profile.exparea} onChange={handleChange} />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary">
                  Update Profile
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
