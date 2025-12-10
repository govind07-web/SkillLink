import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios

const Signup = () => {
    const navigate = useNavigate();
    const [userType, setUserType] = useState('labour'); // 'labour' or 'customer'
    const [formData, setFormData] = useState({
        name: '',
        gender: '',
        address: '',
        country: '',
        state: '',
        city: '',
        contactno: '',
        emailaddress: '',
        password: '',
        confirmPassword: '',
        // Labour specific fields
        exparea: '',
        idProof: null,
        addressProof: null,
        // Customer specific fields
        companyName: ''
    });

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (files) {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

   const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    const submitData = new FormData();

    // Append common fields
    submitData.append('name', formData.name);
    submitData.append('gender', formData.gender);
    submitData.append('address', formData.address);
    submitData.append('country', formData.country);
    submitData.append('state', formData.state);
    submitData.append('city', formData.city);
    submitData.append('contactno', formData.contactno);
    submitData.append('emailaddress', formData.emailaddress);
    submitData.append('password', formData.password);

    if (userType === 'labour') {
        submitData.append('exparea', formData.exparea);
        submitData.append('idProof', formData.idProof);
        submitData.append('addressProof', formData.addressProof);
    } else if (userType === 'customer') {
        submitData.append('companyName', formData.companyName);
    }

    try {
        const endpoint = userType === 'labour'
            ? 'http://localhost:5000/api/labour/register'
            : 'http://localhost:5000/api/customer/register';

        const response = await axios.post(endpoint, submitData, {
            headers: {
                'Content-Type':userType === 'labour'? 'multipart/form-data':"application/json"
            }
        });

        console.log(response.data);
        alert('Registration successful!');
        navigate('/login')
        // Redirect if needed
    } catch (error) {
        console.error("Error during signup:", error);
        alert('Error during signup. Please try again!');
    }
};

    return (
        <>
            <Navbar />
            <div className="row about py-5" style={{ backgroundColor: '#0077B5' }}>
                <div className="col-sm-10 mx-auto">
                    <div className="row mt-4">
                        <div className="col-sm-6">
                            <h1 className="text-light fw-bold about_title">Registration Now</h1>
                            <p className="text-light mt-4">
                                {userType === 'labour'
                                    ? "Create your account to find work opportunities near you."
                                    : "Create your account to find skilled workers for your needs."}
                            </p>
                            <Link to="/" className="text-decoration-none text-light fw-bold">Home | </Link>
                            <span className="text-decoration-none text-light fw-bold">Register</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mt-4 mb-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row bg-light shadow-lg p-3">
                        {/* User Type Selection */}
                        <div className="col-sm-12 mb-4">
                            <div className="btn-group w-100" role="group">
                                <button
                                    type="button"
                                    className={`btn ${userType === 'labour' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setUserType('labour')}
                                >
                                    I'm a Job Seeker (Labour)
                                </button>
                                <button
                                    type="button"
                                    className={`btn ${userType === 'customer' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setUserType('customer')}
                                >
                                    I'm a Job Provider (Customer)
                                </button>
                            </div>
                        </div>

                        {/* Registration Form */}
                        <div className="col-sm-12">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    {/* Common Fields */}
                                    <div className="col-sm-6">
                                        <input
                                            type="text"
                                            name="name"
                                            className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                            placeholder="Full Name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <select
                                            name="gender"
                                            className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                            value={formData.gender}
                                            onChange={handleChange}
                                            required
                                        >
                                            <option value="">Select Gender</option>
                                            <option value="Male">Male</option>
                                            <option value="Female">Female</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    {/* Labour or Customer specific fields */}
                                    {userType === 'labour' && (
                                        <>
                                            <div className="col-sm-12">
                                                <input
                                                    type="text"
                                                    name="exparea"
                                                    className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                                    placeholder="Your Skills/Expertise Area"
                                                    value={formData.exparea}
                                                    onChange={handleChange}
                                                    required
                                                />
                                            </div>
                                            <div className="col-sm-6">
                                                <input
                                                    type="file"
                                                    name="idProof"
                                                    className="form-control p-3 shadow-none border border-1 rounded-0"
                                                    onChange={handleChange}
                                                    accept=".pdf,.jpg,.jpeg,.png"
                                                    required
                                                />
                                            </div>
                                            <div className="col-sm-6">
                                                <input
                                                    type="file"
                                                    name="addressProof"
                                                    className="form-control p-3 shadow-none border border-1 rounded-0"
                                                    onChange={handleChange}
                                                    accept=".pdf,.jpg,.jpeg,.png"
                                                    required
                                                />
                                            </div>
                                        </>
                                    )}

                                    {userType === 'customer' && (
                                        <div className="col-sm-12">
                                            <input
                                                type="text"
                                                name="companyName"
                                                className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                                placeholder="Company/Organization Name (if any)"
                                                value={formData.companyName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    )}

                                    {/* Common fields for both */}
                                    <div className="col-sm-6">
                                        <input
                                            type="tel"
                                            name="contactno"
                                            className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                            placeholder="Contact Number"
                                            value={formData.contactno}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <input
                                            type="email"
                                            name="emailaddress"
                                            className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                            placeholder="Email Address"
                                            value={formData.emailaddress}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <input
                                            type="password"
                                            name="password"
                                            className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                            placeholder="Create Password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="col-sm-6">
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            className="form-control p-3 mt-3 shadow-none border border-1 rounded-0"
                                            placeholder="Confirm Password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <button className="btn btn-primary mt-4 px-4 py-3 rounded-0 w-100" type="submit">
                                    {userType === 'labour' ? 'Register as Job Seeker' : 'Register as Job Provider'}
                                </button>
                                <div className="row mt-3 text-center">
                                    <div className="col-12">
                                        <span>Already have an Account? </span>
                                        <Link to="/Signin">Login Here</Link>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default Signup;
