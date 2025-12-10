import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Or from "../assets/img/About/or.gif";

const Login = () => {
    const [userType, setUserType] = useState('labour');
    const [loginData, setLoginData] = useState({
        username: '',
        password: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setLoginData({ ...loginData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                username: loginData.username,
                password: loginData.password,
                userType: userType
            });

            alert(res.data.message);

            // Store user info in localStorage
            localStorage.setItem("role", res.data.user.role);
            localStorage.setItem("userId", res.data.user.id);

            // Redirect based on role
            switch (res.data.user.role) {
                case 'labour':
                    navigate('/labour');
                    break;
                case 'customer':
                    navigate('/jobprovider');
                    break;
                case 'admin':
                    navigate('/admin');
                    break;
                default:
                    navigate('/');
            }

        } catch (err) {
            alert(err.response?.data?.message || "Login failed. Please try again.");
        }
    };

    return (
        <>
            <Navbar />
            <div className="row about py-5" style={{ backgroundColor: '#0077B5' }}>
                <div className="col-sm-10 mx-auto">
                    <div className="row mt-4">
                        <div className="col-sm-6">
                            <h1 className="text-light fw-bold about_title">Login</h1>
                            <p className="text-light mt-4">
                                {userType === 'labour' ? 'Access your job seeker account' :
                                    userType === 'customer' ? 'Access your job provider account' :
                                        'Access admin dashboard'}
                            </p>
                            <div className="mt-4">
                                <Link to="/" className="text-decoration-none text-light fw-bold">Home | </Link>
                                <span className="text-light fw-bold">Login</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mt-4 mb-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row bg-light shadow-lg p-3">

                        {/* Role Selector */}
                        <div className="col-sm-12 mb-4">
                            <div className="btn-group w-100" role="group">
                                <button type="button"
                                    className={`btn ${userType === 'labour' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setUserType('labour')}>
                                    Job Seeker
                                </button>
                                <button type="button"
                                    className={`btn ${userType === 'customer' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setUserType('customer')}>
                                    Job Provider
                                </button>
                                <button type="button"
                                    className={`btn ${userType === 'admin' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setUserType('admin')}>
                                    Admin
                                </button>
                            </div>
                        </div>

                        {/* Social Login */}
                        <div className="col-sm-5 border p-2">
                            <h4 className="fw-bold">Login With</h4>
                            <p className="color">Quick login using your social media accounts</p>
                            <button className="btn btn-primary w-100 rounded-0" style={{ backgroundColor: "#0077B5" }}>
                                <i className="fa-brands fa-linkedin pe-3" /> Log in with LinkedIn
                            </button>
                            <button className="btn btn-danger w-100 rounded-0 mt-2" style={{ backgroundColor: "#DD4B39" }}>
                                <i className="fa-brands fa-google pe-2" /> Log in with Google
                            </button>
                            <button className="btn btn-primary w-100 rounded-0 mt-2" style={{ backgroundColor: "#3B5999" }}>
                                <i className="fa-brands fa-facebook pe-2" /> Log in with Facebook
                            </button>
                        </div>

                        {/* OR GIF */}
                        <div className="col-sm-2 d-flex align-items-center justify-content-center">
                            <img src={Or} width={100} height={100} alt="or" />
                        </div>

                        {/* Login Form */}
                        <div className="col-sm-5 mx-auto border p-2">
                            <form onSubmit={handleSubmit}>
                                <input
                                    type="text"
                                    name="username"
                                    className="form-control p-3 shadow-none border border-1 rounded-0"
                                    placeholder={userType === 'admin' ? 'Admin Username' : 'Email or Phone Number'}
                                    value={loginData.username}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control mt-3 p-3 shadow-none border border-1 rounded-0"
                                    placeholder="Password"
                                    value={loginData.password}
                                    onChange={handleChange}
                                    required
                                />
                                <button type="submit" className="btn btn-primary mt-3 px-4 py-3 rounded-0 w-100">
                                    {userType === 'admin' ? 'Admin Login' : 'Login'}
                                </button>
                                <div className="row mt-2">
                                    <div className="col-8 col-sm-7">
                                        <span>Don't have an Account? </span>
                                        <Link to="/Signup">Create Account</Link>
                                    </div>
                                    <div className="col-4 col-sm-5 text-end">
                                        <Link to="/forgot-password">Forgot Password?</Link>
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
};

export default Login;
