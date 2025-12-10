import React from 'react';
import Logo from "../assets/img/logo.png";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaPaperPlane } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer bg-black text-white pt-5 pb-4">
            <div className="container">
                <div className="row g-4">

                    {/* Company Info */}
                    <div className="col-lg-4 col-md-6">
                        <img src={Logo} alt="Company Logo" height="45" className="mb-3" />
                        <p className="mb-3">
                            Find your dream job or ideal candidate. Recruitiz simplifies the hiring and job search process.
                        </p>
                        <div className="d-flex gap-3 mt-3">
                            {[FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram].map((Icon, idx) => (
                                <a key={idx} href="#" className="icon-wrapper">
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-uppercase mb-3">Quick Links</h6>
                        <ul className="list-unstyled small">
                            {['Home', 'About Us', 'Job Categories', 'Contact', 'Privacy Policy'].map((item, i) => (
                                <li key={i}><a href="#" className="footer-link">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Job Seekers */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-uppercase mb-3">Job Seekers</h6>
                        <ul className="list-unstyled small">
                            {['Browse Jobs', 'Submit Resume', 'Job Alerts', 'Career Advice', 'My Account'].map((item, i) => (
                                <li key={i}><a href="#" className="footer-link">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Employers */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-uppercase mb-3">Employers</h6>
                        <ul className="list-unstyled small">
                            {['Post a Job', 'Browse Candidates', 'Pricing Plans', 'Recruitment Tips', 'Dashboard'].map((item, i) => (
                                <li key={i}><a href="#" className="footer-link">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="col-lg-2 col-md-6">
                        <h6 className="text-uppercase mb-3">Newsletter</h6>
                        <p className="small">Get the latest updates on job openings and hiring trends.</p>
                        <div className="input-group">
                            <input 
                                type="email" 
                                className="form-control bg-dark border-light text-white rounded-start" 
                                placeholder="Your Email" 
                            />
                            <button className="btn btn-primary rounded-end">
                                <FaPaperPlane />
                            </button>
                        </div>
                    </div>
                </div>

                <hr className="border-secondary mt-5" />

                <div className="d-flex flex-column flex-md-row justify-content-between text-white small mt-3">
                    <div>&copy; {new Date().getFullYear()} Recruitiz. All rights reserved.</div>
                   
                </div>
            </div>

            {/* Custom styles */}
            <style jsx>{`
                .footer-link {
                    color: white;
                    text-decoration: none;
                    display: block;
                    margin-bottom: 0.5rem;
                    transition: all 0.3s ease;
                }
                .footer-link:hover {
                    color: #0d6efd;
                    padding-left: 5px;
                }
                .icon-wrapper {
                    background: #222;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    transition: all 0.3s ease;
                }
                .icon-wrapper:hover {
                    background: #0d6efd;
                    transform: scale(1.1);
                }
                .form-control::placeholder {
                    color: #aaa;
                }
                .form-control:focus {
                    background-color: #111;
                    box-shadow: none;
                    color: #fff;
                }
                .btn-primary {
                    background-color: #0d6efd;
                    border-color: #0d6efd;
                }
                .btn-primary:hover {
                    background-color: #0b5ed7;
                    border-color: #0a58ca;
                }
                .border-secondary {
                    border-color: #333 !important;
                }
            `}</style>
        </footer>
    );
};

export default Footer;
