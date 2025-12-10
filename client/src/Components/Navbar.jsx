import React from 'react';
import Logo from "../assets/img/logo2.png";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 shadow-sm">
            <div className="container">
                <Link className="navbar-brand w-25 " to="/">
                <img src={Logo} className='w-25' alt="" />
                <font face="Sans-Serif" size="5" className="fw-bold"><b>SkillLink</b></font>
                </Link>
                
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                    aria-controls="navbarNav"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto">
                        <li className="nav-item px-3">
                            <Link to="/" className="nav-link text-dark fw-medium" aria-current="page">
                                Home
                            </Link>
                        </li>
                        <li className="nav-item px-3">
                            <Link to="/About" className="nav-link text-dark fw-medium">
                                About Us
                            </Link>
                        </li>
                        <li className="nav-item px-3">
                            <Link to="/Category" className="nav-link text-dark fw-medium">
                                Job Categories
                            </Link>
                        </li>
                        <li className="nav-item px-3">
                            <Link to="/Contact" className="nav-link text-dark fw-medium">
                                Contact
                            </Link>
                        </li>
                    </ul>
                    
                    <div className="d-flex ms-auto">
                        <Link to="/Signin" className="btn btn-outline-primary me-2">
                            Login
                        </Link>
                        <Link to="/Signup" className="btn btn-primary">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;