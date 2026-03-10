import React, { useEffect } from 'react'

import Navbar from '../Components/Navbar'
import HeroImg from '../assets/img/hero-image.png'
import Hero_img from '../assets/img/job-portal-website.png'
import Job from '../assets/img/job.jpg'
import Job1 from '../assets/img/job1.jpg'
import Job2 from '../assets/img/job2.jpg'
import Soft from '../assets/img/soft.png'
import DGM from '../assets/img/DGM.png'
import GD from '../assets/img/GD.png'
import SM from '../assets/img/SM.png'
import UI from '../assets/img/UI.png'
import PD from '../assets/img/PD.png'
import WD from '../assets/img/WD.png'
import AD from '../assets/img/AD.png'
import Card from '../assets/img/card.jpg'
import Card1 from '../assets/img/card1.jpg'
import Card2 from '../assets/img/card2.jpg'
import Card4 from '../assets/img/card4.jpg'
import Card5 from '../assets/img/conn.avif'
import News from '../assets/img/news.jpg'
import News1 from '../assets/img/news1.jpg'
import News2 from '../assets/img/news2.jpg'
import Footer from '../Components/Footer'

import AOS from 'aos';
import { Link } from 'react-router-dom'
const Home = () => {
    useEffect(() => {
        AOS.init();
      }, []);
    return (
        <>
            <Navbar />
        {/* Hero Section */}
   {/* Hero Section */}
<div className="hero-section position-relative overflow-hidden">
  <div className="container py-5">
    <div className="row g-4 align-items-center">
      {/* Text + Form */}
      <div className="col-lg-6">
        <div className="hero-content">
          <h1 className="display-3 fw-bold mb-4 text-gradient animate__animated animate__fadeInUp">
            Find Your <span className="highlight">Dream Job</span><br />
            Build a Better Future
          </h1>
          
          <p className="lead mb-4 text-muted animate__animated animate__fadeInUp animate__delay-1s">
            Discover thousands of job opportunities tailored for you. 
            <br className="d-none d-md-block" />
            <strong> Recruitiz</strong> connects talent with opportunity.
          </p>

          {/* Search Form */}
          <form className="mt-4 animate__animated animate__fadeInUp animate__delay-2s">
            <div className="search-box p-3 rounded-4 shadow-lg bg-glass">
              <div className="row g-2">
                {/* What */}
                <div className="col-md-5">
                  <div className="form-floating">
                    <input
                      type="text"
                      id="jobSearch"
                      placeholder="Job title or keywords"
                      className="form-control border-0 bg-transparent ps-0"
                    />
                    <label htmlFor="jobSearch" className="text-muted">
                      <i className="fas fa-search me-2"></i>Job title or keywords
                    </label>
                  </div>
                </div>

                {/* Where */}
                <div className="col-md-5">
                  <div className="form-floating">
                    <input
                      type="text"
                      id="location"
                      placeholder="Location"
                      className="form-control border-0 bg-transparent ps-0"
                    />
                    <label htmlFor="location" className="text-muted">
                      <i className="fas fa-map-marker-alt me-2"></i>Location
                    </label>
                  </div>
                </div>

                {/* Button */}
                <div className="col-md-2">
                  <button 
                    type="submit" 
                    className="btn btn-primary btn-gradient w-100 h-100 py-3 rounded-3 pulse-animate"
                  >
                    <i className="fas fa-search"></i>
                  </button>
                </div>
              </div>
            </div>
          </form>

          {/* Popular Searches */}
        
        </div>
      </div>

      {/* Image */}
      <div className="col-lg-6 d-none d-lg-flex justify-content-center animate__animated animate__fadeInRight">
        <div className="hero-image-container position-relative">
          <img 
            src={Hero_img} 
            className="img-fluid rounded-4 hero-img floating" 
            alt="Happy professionals" 
          />
          <div className="floating-card card-1 shadow-sm">
            <div className="d-flex align-items-center">
              <div className="icon-box bg-primary">
                <i className="fas fa-briefcase text-white"></i>
              </div>
              <div className="ms-3">
                <h6 className="mb-0">50K+ Jobs</h6>
                <small className="text-muted">Available</small>
              </div>
            </div>
          </div>
          <div className="floating-card card-2 shadow-sm">
            <div className="d-flex align-items-center">
              <div className="icon-box bg-success">
                <i className="fas fa-building text-white"></i>
              </div>
              <div className="ms-3">
                <h6 className="mb-0">2K+ Companies</h6>
                <small className="text-muted">Hiring</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Animated Background Elements */}
  <div className="hero-shape-1"></div>
  <div className="hero-shape-2"></div>
  <div className="hero-shape-3"></div>

  {/* Styles */}
  <style jsx>{`
    .hero-section {
      background: linear-gradient(135deg, #1e3a8a 0%, #111827 100%);
      color: white;
      padding: 5rem 0;
      position: relative;
    }
    
    .text-gradient {
      background: linear-gradient(to right, #ffffff, #c2d6ff);
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .highlight {
      position: relative;
      display: inline-block;
    }
    
    .highlight:after {
      content: '';
      position: absolute;
      bottom: 5px;
      left: 0;
      width: 100%;
      height: 8px;
      background: rgba(99, 102, 241, 0.5);
      z-index: -1;
      border-radius: 4px;
    }
    
    .bg-glass {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .btn-gradient {
      background: linear-gradient(to right, #4f46e5, #7c3aed);
      border: none;
      transition: all 0.3s ease;
    }
    
    .btn-gradient:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(79, 70, 229, 0.3);
    }
    
    .pulse-animate {
      animation: pulse 2s infinite;
    }
    
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
    
    .hero-img {
      max-height: 500px;
      object-fit: cover;
      z-index: 2;
      position: relative;
    }
    
    .floating {
      animation: floating 6s ease-in-out infinite;
    }
    
    @keyframes floating {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-15px); }
      100% { transform: translateY(0px); }
    }
    
    .floating-card {
      position: absolute;
      background: white;
      padding: 1rem;
      border-radius: 12px;
      z-index: 3;
      animation: floating 4s ease-in-out infinite;
    }
    
    .card-1 {
      top: 20px;
      left: -30px;
      animation-delay: 0.5s;
    }
    
    .card-2 {
      bottom: 30px;
      right: -20px;
      animation-delay: 1s;
    }
    
    .icon-box {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .hover-grow {
      transition: all 0.3s ease;
    }
    
    .hover-grow:hover {
      transform: scale(1.1);
      box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .hero-shape-1, .hero-shape-2, .hero-shape-3 {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.05);
    }
    
    .hero-shape-1 {
      width: 300px;
      height: 300px;
      top: -100px;
      left: -100px;
    }
    
    .hero-shape-2 {
      width: 200px;
      height: 200px;
      bottom: -50px;
      right: -50px;
    }
    
    .hero-shape-3 {
      width: 150px;
      height: 150px;
      top: 30%;
      right: 20%;
    }
    
    .form-control {
      color: white !important;
    }
    
    .form-control:focus {
      box-shadow: none;
      background: rgba(255, 255, 255, 0.2) !important;
    }
    
    .form-floating label {
      color: #a1a1aa !important;
    }
  `}</style>
</div>
{/* hero Section End  */}
{/* second-hero-section */}
<div className="account-steps py-5 bg-light">
  <div className="container">
    <div className="row g-4">
      {/* Step 1 */}
      <div className="col-md-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 hover-effect">
          <div className="icon-circle bg-primary text-white mb-3">
            <i className="fas fa-user-edit"></i>
          </div>
          <h5 className="fw-bold">Register Your Account</h5>
          <p className="mb-0 text-muted">
            Create your profile in minutes and access thousands of jobs.
          </p>
          <div className="step-number mt-3 text-primary">01</div>
        </div>
      </div>

      {/* Step 2 */}
      <div className="col-md-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 hover-effect">
          <div className="icon-circle bg-success text-white mb-3">
            <i className="fas fa-file-upload"></i>
          </div>
          <h5 className="fw-bold">Upload Your Resume</h5>
          <p className="mb-0 text-muted">
            Our system will match your skills with perfect job opportunities.
          </p>
          <div className="step-number mt-3 text-success">02</div>
        </div>
      </div>

      {/* Step 3 */}
      <div className="col-md-4">
        <div className="p-4 bg-white rounded shadow-sm h-100 hover-effect">
          <div className="icon-circle bg-info text-white mb-3">
            <i className="fas fa-paper-plane"></i>
          </div>
          <h5 className="fw-bold">Apply For Dream Job</h5>
          <p className="mb-0 text-muted">
            One-click apply and get notifications when employers view you.
          </p>
          <div className="step-number mt-3 text-info">03</div>
        </div>
      </div>
    </div>
  </div>

  <style jsx>{`
    .account-steps {
      position: relative;
      overflow: hidden;
    }
    .icon-circle {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
    }
    .hover-effect {
      transition: all 0.3s ease;
      border: 1px solid rgba(0,0,0,0.05);
    }
    .hover-effect:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
    }
    .step-number {
      font-size: 0.9rem;
      font-weight: bold;
    }
  `}</style>
</div>

            {/* second-hero-section end */}

            <div className="row mt-2 py-2">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-12 d-flex justify-content-center">
                            <div className="text-center">
                                <div>
                                    <a
                                        href="#"
                                        className="btn_c px-3 py-2 text-decoration-none text-light"
                                    >
                                        Job Category
                                    </a>
                                </div>
                                <div>
                                    <h1 className="heading2">Choose Your Desire Category</h1>
                                </div>
                                <div>
                                    <p className="mt-3">
                                        There are many variations of passages of Lorem Ipsum available,
                                        but the <br />
                                        majority have suffered alteration in some form.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row py-5 mt-2 bg-light shadow-lg p-2">
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 ">
                            <div className="catagary">
                                <div>
                                    <a href="#">
                                       <i class="fa-solid fa-user text-center"></i>
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Women's <br />
                                        Salon
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3 col-sm-6 ">
                            <div className="catagary">
                                <div>
                                    <a href="#" className="ms-3">
                                        <i class="fa-solid fa-user text-center"></i>
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Men's <br />
                                        Salon
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 ">
                            <div className="catagary">
                                <div>
                                    <a href="#" className="ms-3">
                                        <i className="fa-solid fa-house" />
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        AC & Appliance <br />
                                        Repair
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 ">
                            <div className="catagary">
                                <div>
                                    <a href="#" className="ms-3">
                                        <i class="fa-solid fa-hand-sparkles"></i>
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Cleaning <br />
                                        
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 mt-2 ">
                            <div className="catagary">
                                <div>
                                    <a href="#">
                                        <i className="fa-solid fa-gear text-center" />
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Technical <br />
                                        Support
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 mt-2 ">
                            <div className="catagary">
                                <div>
                                    <a href="#" className="ms-3">
                                        <i class="fa-solid fa-bolt"></i>
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Electrician <br />
                                        Plumber <br />
                                        Carpenter
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 mt-2 ">
                            <div className="catagary">
                                <div>
                                    <a href="#" className="ms-3">
                                        <i class="fa-solid fa-filter"></i>
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Native Water <br />
                                        Purifier
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div data-aos="zoom-in" className="col-6 col-lg-3 col-md-3  col-sm-6 mt-2 ">
                            <div className="catagary">
                                <div>
                                    <a href="#" className="ms-3">
                                       <i class="fa-solid fa-brush"></i>
                                    </a>
                                    <p className="m-0 p-0 text-center">
                                        Painting & <br />
                                        Waterproofing
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row py-5 mt-4 bg-light">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-6">
                            <div className="row">
                                <div className="col-6 col-sm-6 pb-5">
                                    <img
                                        src={Job}
                                        className="img-fluid rounded-2"
                                        height="200px"
                                        width="95%"
                                        alt=""
                                    />
                                </div>
                                <div className="col-6 col-sm-6 pt-5">
                                    <img
                                        src={Job1}
                                        className="img-fluid rounded-2 mt-4"
                                        alt=""
                                    />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-6 col-sm-6">
                                    <img
                                        src={Job2}
                                        className="img-fluid rounded-2"
                                        style={{ marginTop: "-20px" }}
                                        height="200px"
                                        width="95%"
                                        alt=""
                                    />
                                </div>
                                <div
                                    className="col-6 col-sm-6 mt-3 p-3 d-flex justify-content-center align-items-center"
                                    style={{
                                        height: 230,
                                        width: 225,
                                        background: "#2042E2",
                                        borderRadius: 5
                                    }}
                                >
                                    <div>
                                        <i className="fa-solid fa-check check" />
                                        <p className="m-0 text-light">
                                            Job alert! <br />
                                            104 new jobs are available in this week!
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-6 pt-3 ps-5">
                            <h1 className="fw-bold mt-5">
                                Help you to get the <br />
                                best job that fits you
                            </h1>
                            <div className="mt-5 d-flex">
                                <div className="me-3">
                                    <i className="fa-solid fa-border-all ico p-3" />
                                </div>
                                <div>
                                    <h5 className="fw-bold">#1 Jobs site in Lucknow</h5>
                                    <p>
                                        Leverage agile frameworks to provide a robust <br /> synopsis for
                                        high level overviews. Iterative
                                    </p>
                                </div>
                            </div>
                            <div className="mt-5 d-flex">
                                <div className="me-3">
                                    <i className="fa-solid fa-border-all ico p-3" />
                                </div>
                                <div>
                                    <h5 className="fw-bold">#1 Jobs site in Delhi</h5>
                                    <p>
                                        Leverage agile frameworks to provide a robust <br /> synopsis for
                                        high level overviews. Iterative
                                    </p>
                                </div>
                            </div>
                            <div className="mt-5 d-flex">
                                <div className="me-3">
                                    <i className="fa-solid fa-border-all ico p-3" />
                                </div>
                                <div>
                                    <h5 className="fw-bold">#1 Jobs site in Mumbai</h5>
                                    <p>
                                        Leverage agile frameworks to provide a robust <br /> synopsis for
                                        high level overviews. Iterative
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>




            {/* resume-upload-section */}

<div className="resume-cta-fullwidth position-relative overflow-hidden py-5">
  {/* Animated background elements */}
  <div className="position-absolute w-100 h-100">
    <div className="animated-dots dots-1"></div>
    <div className="animated-dots dots-2"></div>
    <div className="floating-shape shape-1"></div>
  </div>

  <div className="container-fluid px-0">
    <div className="row g-0">
      <div className="col-12">
        <div className="resume-card-fullwidth p-4 p-lg-5 text-center">
          {/* Animated Tag */}
          <div className="animate__animated animate__zoomIn">
            <span className="promo-tag-fullwidth bg-white text-primary-dark fw-bold py-2 px-4 rounded-pill shadow-sm">
              <span className="tag-text">YOUR CAREER STARTS HERE</span>
              <span className="tag-arrow">→</span>
            </span>
          </div>

          {/* Main Heading with animated words */}
          <h1 className="display-5 fw-bold text-white mt-4 mb-3">
            <span className="heading-word animate__animated animate__fadeInUp">Discover</span>{' '}
            <span className="heading-word animate__animated animate__fadeInUp animate__delay-1s">Amazing</span>{' '}
            <span className="heading-word animate__animated animate__fadeInUp animate__delay-2s">Opportunities</span>
          </h1>

          {/* Animated Subheading */}
          <p className="lead text-white-80 mb-4 mx-auto animate__animated animate__fadeIn animate__delay-3s">
            Let top employers find you - upload your resume today
          </p>

          {/* Animated Button with floating effect */}
          <div className="animate__animated animate__fadeInUp animate__delay-4s">
            <Link to={'/signin'} className="btn-upload-fullwidth btn btn-black btn-lg px-5 py-3 rounded-pill fw-bold">
              <span className="btn-content">
                <i className="fas fa-upload me-2"></i>
                UPLOAD RESUME
              </span>
              <span className="btn-arrow">→</span>
            </Link>
          </div>

          {/* Animated Stats */}
          <div className="row stats-row justify-content-center mt-5 animate__animated animate__fadeIn animate__delay-5s">
            <div className="col-auto">
              <div className="stat-bubble">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Jobs</div>
              </div>
            </div>
            <div className="col-auto">
              <div className="stat-bubble">
                <div className="stat-number">2.5K+</div>
                <div className="stat-label">Companies</div>
              </div>
            </div>
            <div className="col-auto">
              <div className="stat-bubble">
                <div className="stat-number">95%</div>
                <div className="stat-label">Success</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  {/* Styles */}
  <style jsx>{`
    .resume-cta-fullwidth {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
      min-height: 400px;
      display: flex;
      align-items: center;
    }
    
    .resume-card-fullwidth {
      position: relative;
      z-index: 2;
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 1rem;
    }
    
    .animated-dots {
      position: absolute;
      background-image: radial-gradient(#ffffff 15%, transparent 15%);
      background-size: 20px 20px;
      opacity: 0.1;
    }
    
    .dots-1 {
      width: 300px;
      height: 300px;
      top: -50px;
      left: -50px;
      animation: rotate 20s linear infinite;
    }
    
    .dots-2 {
      width: 400px;
      height: 400px;
      bottom: -100px;
      right: -100px;
      animation: rotate 25s linear infinite reverse;
    }
    
    .floating-shape {
      position: absolute;
      background: rgba(255,255,255,0.05);
      border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
    }
    
    .shape-1 {
      width: 200px;
      height: 200px;
      top: 20%;
      right: 10%;
      animation: float 8s ease-in-out infinite;
    }
    
    .promo-tag-fullwidth {
      display: inline-flex;
      align-items: center;
      font-size: 0.8rem;
      letter-spacing: 1px;
      transition: all 0.3s ease;
    }
    
    .tag-arrow {
      margin-left: 8px;
      transition: all 0.3s ease;
      opacity: 0;
      transform: translateX(-10px);
    }
    
    .promo-tag-fullwidth:hover .tag-arrow {
      opacity: 1;
      transform: translateX(0);
    }
    
    .heading-word {
      display: inline-block;
    }
    
    .btn-upload-fullwidth {
      position: relative;
      overflow: hidden;
      transition: all 0.3s ease;
    }
    
    .btn-upload-fullwidth:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(0,0,0,0.2);
    }
    
    .btn-upload-fullwidth .btn-arrow {
      margin-left: 8px;
      transition: all 0.3s ease;
      opacity: 0;
      transform: translateX(-10px);
    }
    
    .btn-upload-fullwidth:hover .btn-arrow {
      opacity: 1;
      transform: translateX(0);
    }
    
    .btn-upload-fullwidth::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to right, transparent 0%, rgba(255,255,255,0.2) 100%);
      transform: translateX(-100%);
      transition: transform 0.6s ease;
    }
    
    .btn-upload-fullwidth:hover::after {
      transform: translateX(100%);
    }
    
    .stat-bubble {
      background: rgba(255,255,255,0.1);
      border-radius: 50%;
      width: 100px;
      height: 100px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      transition: all 0.3s ease;
    }
    
    .stat-bubble:hover {
      transform: scale(1.1);
      background: rgba(255,255,255,0.2);
    }
    
    .stat-number {
      font-size: 1.5rem;
      font-weight: bold;
      color: white;
    }
    
    .stat-label {
      font-size: 0.8rem;
      color: rgba(255,255,255,0.8);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    @keyframes rotate {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      50% { transform: translateY(-20px) rotate(5deg); }
    }
  `}</style>
</div>
            {/* resume-upload-section end */}
{/* 
 recent - jobs  */}


             <div className="row mt-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-12 d-flex justify-content-center">
                            <div className="text-center">
                                <div>
                                    <a
                                        href="#"
                                        className="btn_c px-3 py-2 text-decoration-none text-light rounded-2"
                                    >
                                        HOT JOBS
                                    </a>
                                </div>
                                <div>
                                    <h1 className="heading2">Browse Recent Jobs</h1>
                                </div>
                                <div>
                                    <p className="mt-3">
                                        There are many variations of passages of Lorem Ipsum available,
                                        but the <br />
                                        majority have suffered alteration in some form.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-1">
                        <div className="col-sm-12 mt-1 col-lg-6 col-md-12 col-12">
                            <div className="card mb-3 h-100 py-2">
                                <div className="row g-0">
                                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                                        <img
                                            src={Soft}
                                            className="img-fluid rounded-start"
                                            alt="..."
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                <h5 className="card-title fw-bold">Home Appliances </h5>
                                                <div className='d-flex gap-2'>
                                                    <Link to={'/Signin'} className="btn btn-primary">Apply</Link>
                                                    <button className="btn btn-primary py-1">Full Time</button>
                                                </div>
                                            </div>
                                            <hr />
                                            <p className="card-text">
                                                This is a wider card with supporting text below as a natural
                                                lead-in to additional content. This content is a little bit
                                                longer.
                                            </p>
                                            <p className="card-text">
                                                <small className="text-muted">
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-dark job_apply px-2 py-1"
                                                    >
                                                        recruitiz.com
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1 "
                                                    >
                                                        ₹25k - 30k
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1"
                                                    >
                                                        <i className="fa-solid fa-location-dot" />
                                                        Lucknow
                                                    </a>
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 col-lg-6 col-md-12 col-12 mt-1">
                            <div className="card mb-3 h-100 py-2">
                                <div className="row g-0">
                                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                                        <img
                                            src={DGM}
                                            className="img-fluid rounded-start"
                                            alt="..."
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                <h5 className="card-title fw-bold">Water Purifier</h5>
                                                <div className='d-flex gap-2'>
                                                    <Link to={'/Signin'} className="btn btn-primary">Apply</Link>
                                                    <button className="btn btn-primary py-1">Full Time</button>
                                                </div>
                                            </div>
                                            <hr />
                                            <p className="card-text">
                                                This is a wider card with supporting text below as a natural
                                                lead-in to additional content. This content is a little bit
                                                longer.
                                            </p>
                                            <p className="card-text">
                                                <small className="text-muted">
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-dark job_apply px-2 py-1"
                                                    >
                                                        recruitiz.com
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1 "
                                                    >
                                                        ₹25k - 30k
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1"
                                                    >
                                                        <i className="fa-solid fa-location-dot" />
                                                        Delhi
                                                    </a>
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-1">
                        <div className="col-sm-12 mt-1 col-lg-6 col-md-12 col-12">
                            <div className="card mb-3 h-100 py-2">
                                <div className="row g-0">
                                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                                        <img
                                            src={GD}
                                            className="img-fluid rounded-start"
                                            alt="..."
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                <h5 className="card-title fw-bold">Sales </h5>
                                                <div className='d-flex gap-2'>
                                                    <Link to={'/Signin'} className="btn btn-primary">Apply</Link>
                                                    <button className="btn btn-primary py-1">Full Time</button>
                                                </div>
                                            </div>
                                            <hr />
                                            <p className="card-text">
                                                This is a wider card with supporting text below as a natural
                                                lead-in to additional content. This content is a little bit
                                                longer.
                                            </p>
                                            <p className="card-text">
                                                <small className="text-muted">
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-dark job_apply px-2 py-1"
                                                    >
                                                        recruitiz.com
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1 "
                                                    >
                                                        ₹25k - 30k
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1"
                                                    >
                                                        <i className="fa-solid fa-location-dot" />
                                                        Delhi
                                                    </a>
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-6 col-md-12 col-12">
                            <div className="card mb-3 h-100 py-2">
                                <div className="row g-0">
                                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                                        <img
                                            src={SM}
                                            className="img-fluid rounded-start"
                                            alt="..."
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                <h5 className="card-title fw-bold">Painting</h5>
                                                <div className='d-flex gap-2'>
                                                    <Link to={'/Signin'} className="btn btn-primary">Apply</Link>
                                                    <button className="btn btn-primary py-1">Full Time</button>
                                                </div>
                                            </div>
                                            <hr />
                                            <p className="card-text">
                                                This is a wider card with supporting text below as a natural
                                                lead-in to additional content. This content is a little bit
                                                longer.
                                            </p>
                                            <p className="card-text">
                                                <small className="text-muted">
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-dark job_apply px-2 py-1"
                                                    >
                                                        recruitiz.com
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1 "
                                                    >
                                                        ₹25k - 30k
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1"
                                                    >
                                                        <i className="fa-solid fa-location-dot" />
                                                        Delhi
                                                    </a>
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-1">
                        <div className="col-sm-12 mt-1 col-lg-6 col-md-12 col-12">
                            <div className="card mb-3 h-100 py-2">
                                <div className="row g-0">
                                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                                        <img
                                            src={UI}
                                            className="img-fluid rounded-start"
                                            alt="..."
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                <h5 className="card-title fw-bold">Product Distributer</h5>
                                                <div className='d-flex gap-2'>
                                                    <Link to={'/Signin'} className="btn btn-primary">Apply</Link>
                                                    <button className="btn btn-primary py-1">Full Time</button>
                                                </div>
                                            </div>
                                            <hr />
                                            <p className="card-text">
                                                This is a wider card with supporting text below as a natural
                                                lead-in to additional content. This content is a little bit
                                                longer.
                                            </p>
                                            <p className="card-text">
                                                <small className="text-muted">
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-dark job_apply px-2 py-1"
                                                    >
                                                        recruitiz.com
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1 "
                                                    >
                                                        ₹25k - 30k
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1"
                                                    >
                                                        <i className="fa-solid fa-location-dot" />
                                                        Delhi
                                                    </a>
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-6 col-md-12 col-12">
                            <div className="card mb-3 h-100 py-2">
                                <div className="row g-0">
                                    <div className="col-md-4 d-flex align-items-center justify-content-center">
                                        <img
                                            src={PD}
                                            className="img-fluid rounded-start"
                                            alt="..."
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between">
                                                <h5 className="card-title fw-bold">Interior Design</h5>
                                                <div className='d-flex gap-2'>
                                                    <Link to={'/Signin'} className="btn btn-primary">Apply</Link>
                                                    <button className="btn btn-primary py-1">Full Time</button>
                                                </div>
                                            </div>
                                            <hr />
                                            <p className="card-text">
                                                This is a wider card with supporting text below as a natural
                                                lead-in to additional content. This content is a little bit
                                                longer.
                                            </p>
                                            <p className="card-text">
                                                <small className="text-muted">
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-dark job_apply px-2 py-1"
                                                    >
                                                        recruitiz.com
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1 "
                                                    >
                                                        ₹25k - 30k
                                                    </a>
                                                    <a
                                                        href="#"
                                                        className="text-decoration-none text-primary job_apply px-2 py-1"
                                                    >
                                                        <i className="fa-solid fa-location-dot" />
                                                        Mumbai
                                                    </a>
                                                </small>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                   
                </div>
            </div>



            {/* recent- jobs end  */}


            <div className="row mt-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-12 d-flex justify-content-center">
                            <div className="text-center">
                                <div>
                                    <a
                                        href="#"
                                        className="btn_c px-3 py-2 text-decoration-none text-light rounded-2"
                                    >
                                        Featured Jobs
                                    </a>
                                </div>
                                <div>
                                    <h1 className="heading2">Browse Featured Jobs</h1>
                                </div>
                                <div>
                                    <p className="mt-3">
                                        There are many variations of passages of Lorem Ipsum available,
                                        but the <br />
                                        majority have suffered alteration in some form.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-2">
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={Card} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">Laptop Repair</h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Mumbai
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <Link to={'/Signin'} className="btn btn-primary">Apply Now</Link>
                                        <a href="#" className="btn btn-primary">
                                            <i className="fa-regular fa-bookmark pe-2" />
                                            Save It
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={Card1} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">Restaurant Services</h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Mumbai
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <Link to={'/Signin'} className="btn btn-primary">Apply Now</Link>
                                        
                                        <a href="#" className="btn btn-primary">
                                            <i className="fa-regular fa-bookmark pe-2" />
                                            Save It
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={Card2} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold"> Watch Maker</h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Mumbai
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <Link to={'/Signin'} className="btn btn-primary">Apply Now</Link>
                                        <a href="#" className="btn btn-primary">
                                            <i className="fa-regular fa-bookmark pe-2" />
                                            Save It
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-1">
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={Card2} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">Medical services</h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Mumbai
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <Link to={'/Signin'} className="btn btn-primary">Apply Now</Link>
                                        <a href="#" className="btn btn-primary">
                                            <i className="fa-regular fa-bookmark pe-2" />
                                            Save It
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={Card4} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">Auto Mobile Services</h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Mumbai
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <Link to={'/Signin'} className="btn btn-primary">Apply Now</Link>
                                        <a href="#" className="btn btn-primary">
                                            <i className="fa-regular fa-bookmark pe-2" />
                                            Save It
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={Card5} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">Construction Line</h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Lucknow
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <Link to={'/Signin'} className="btn btn-primary">Apply Now</Link>
                                        <a href="#" className="btn btn-primary">
                                            <i className="fa-regular fa-bookmark pe-2" />
                                            Save It
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mt-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-12 d-flex justify-content-center">
                            <div className="text-center">
                                <div>
                                    <a
                                        href="#"
                                        className="btn_c px-3 py-2 text-decoration-none text-light rounded-2"
                                    >
                                        Pricing Table
                                    </a>
                                </div>
                                <div>
                                    <h1 className="heading2">Our Pricing Plan</h1>
                                </div>
                                <div>
                                    <p className="mt-3">
                                        There are many variations of passages of Lorem Ipsum available,
                                        but the <br />
                                        majority have suffered alteration in some form.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-2">
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card py-5 px-5 shadow-lg border-0 position-relative">
                                <h5>BASIC PACK</h5>
                                <h1 className="fw-bold">
                                    &#8377; 10,000
                                    <sub className="text-muted" style={{ fontSize: 15 }}>
                                        per month
                                    </sub>
                                </h1>
                                <br />
                                <hr className="hr" />
                                <ul className="list-unstyled pricing mt-2">
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        5+ Listing
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        Contact With Agent
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        7×24 Fully Support
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        50GB Space
                                    </li>
                                </ul>
                                <br />
                               <Link to={'/Signup'} className="btn btn-primary w-50 py-2">Register Now</Link>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card py-5 px-5 shadow-lg border-0 position-relative">
                                <h5>STANDARD PACK</h5>
                                <h1 className="fw-bold">
                                    &#8377; 20,000
                                    <sub className="text-muted" style={{ fontSize: 15 }}>
                                        per month
                                    </sub>
                                </h1>
                                <br />
                                <hr className="hr" />
                                <ul className="list-unstyled pricing mt-2">
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        5+ Listing
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        Contact With Agent
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        7×24 Fully Support
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        50GB Space
                                    </li>
                                </ul>
                                <br />
                               <Link to={'/Signup'} className="btn btn-primary w-50 py-2">Register Now</Link>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card py-5 px-5 shadow-lg border-0 position-relative">
                                <h5>PREMIUM PACK</h5>
                                <h1 className="fw-bold">
                                    &#8377; 30,000
                                    <sub className="text-muted" style={{ fontSize: 15 }}>
                                        per month
                                    </sub>
                                </h1>
                                <br />
                                <hr className="hr" />
                                <ul className="list-unstyled pricing mt-2">
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        5+ Listing
                                    </li>
                                   
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        Contact With Agent
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        7×24 Fully Support
                                    </li>
                                    <li>
                                        <i className="fa-solid fa-square-check pe-3 text-primary" />
                                        50GB Space
                                    </li>
                                </ul>
                                <br />
                               <Link to={'/Signup'} className="btn btn-primary w-50 py-2">Register Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mt-5 bg-light py-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-12 d-flex justify-content-center">
                            <div className="text-center">
                                <div>
                                    <a
                                        href="#"
                                        className="btn_c px-3 py-2 text-decoration-none text-light rounded-2"
                                    >
                                        latest news
                                    </a>
                                </div>
                                <div>
                                    <h1 className="heading2">Latest News &amp; Blog</h1>
                                </div>
                                <div>
                                    <p className="mt-3">
                                        There are many variations of passages of Lorem Ipsum available,
                                        but the <br />
                                        majority have suffered alteration in some form.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row mt-2">
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={News} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">
                                        The Internet Is A Job Seeker Most Crucial Success
                                    </h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Lucknow
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <a href="#" className="btn btn-primary">
                                            Read More..
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={News1} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">
                                        Today From Connecting With Potential Employers
                                    </h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Lucknow
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <a href="#" className="btn btn-primary">
                                            Read More..
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12 mt-1 col-lg-4 col-md-6 col-12">
                            <div className="card h-100 position-relative">
                                {/* <div class="shape">
                          <p class="text-center m-0 text-light p-0 pb-2">Featured</p>
                      </div> */}
                                <img src={News2} className="card-img-top" alt="..." />
                                <div className="card-body p-4">
                                    <h5 className="card-title fw-bold">
                                        We’ve Weeded Through Hundreds Of Job Hunting
                                    </h5>
                                    <hr />
                                    <p className="card-text">
                                        <small className="text-muted d-flex justify-content-between">
                                            <a
                                                href="#"
                                                className="text-decoration-none text-dark job_apply px-2 py-1"
                                            >
                                                recruitiz.com
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1 "
                                            >
                                                ₹25k - 30k
                                            </a>
                                            <a
                                                href="#"
                                                className="text-decoration-none text-primary job_apply px-2 py-1"
                                            >
                                                <i className="fa-solid fa-location-dot" />
                                                Lucknow
                                            </a>
                                        </small>
                                    </p>
                                    <p className="card-text">
                                        We are looking for Enrollment Advisors who are looking to take
                                        30-35 appointments per week. All leads are pre-scheduled.
                                    </p>
                                    <div className="d-flex justify-content-between">
                                        <a href="#" className="btn btn-primary">
                                            Read More..
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mt-3 py-3">
                <div className="col-sm-10 mx-auto">
                    <div className="row">
                        <div className="col-sm-12 col-lg-6 col-md-6 col-12">
                            <h2 className="fw-bold">Download Our Best Apps</h2>
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do{" "}
                                <br />
                                eiusmod tempor incididunt ut labore et dolore
                            </p>
                        </div>
                        <div className="col-sm-12 col-lg-6 col-md-6 col-12 d-flex justify-content-center align-items-center">
                            <a
                                href="#"
                                className="py-3 px-5 bg-primary text-light rounded-2 text-decoration-none mx-1"
                            >
                                <i className="fa-brands fa-apple pe-2" />
                                App Store
                            </a>
                            <a
                                href="#"
                                className="py-3 px-5 bg-primary text-light rounded-2 text-decoration-none ms-2"
                            >
                                <i className="fa-brands fa-google-play" />
                                Google Play
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <Footer/>
        </>
    )
}

export default Home
