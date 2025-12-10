import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Job from "../assets/img/job.jpg"
import Job1 from "../assets/img/job1.jpg"
import Job2 from "../assets/img/job2.jpg"
import Pro from "../assets/img/pro.webp"
const About = () => {
    return (
        <>
            <Navbar />
            <div className="row about py-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row mt-4">
                        <div className="col-sm-6">
                            <div className="position-relative">
                                <h1 className="text-light fw-bold about_title">About Us</h1>
                            </div>
                            <p className="text-light mt-4">
                                About Us Business plan draws on a wide range of knowledge from
                                different business disciplines. Business draws on a wide range of
                                different business .
                            </p>
                            <div className="mt-4">
                                <a
                                    href="./Index.html"
                                    className="text-decoration-none text-light fw-bold"
                                >
                                    Home |{" "}
                                </a>
                                <a
                                    href="./AboutUs.html"
                                    className="text-decoration-none text-light fw-bold"
                                >
                                    {" "}
                                    About
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row py-3">
                <div className="col-lg-10 mx-auto">
                    <div className="row align-items-center">
                        <div className="col-md-6">
                            <p className="text-danger fw-semibold small">WHAT WE ARE DOING</p>
                            <h2 className="fw-bold mb-3">
                                24k Talented people <br /> are getting Jobs
                            </h2>
                            <p className="text-muted fw-semibold">
                                Mollit anim laborum duis au dolor in voluptate velit ess cillum dolore eu lore dsu quality mollit anim laborumis au dolor in voluptate velit cillum.
                            </p>
                            <p className="text-muted small">
                                Mollit anim laborum. Duis aute irfuq dhjko lohr in re voluptate velit esscillum lore eu quife nrulla pariatur. Excepteur signit oca cupidatat non inulapdeserunt mollit aboru. temnthp incididunt ut labore mollit anim laborum suis aute.
                            </p>
                            <button className="btn btn-danger mt-3">Post A Job</button>
                        </div>
                        <div className="col-md-6 position-relative text-center">
                            <img src={Pro} style={{ height: "400px" }} alt="Professional" className="img-fluid rounded-3" />
                            <div className="since-box bg-primary text-white p-3 position-absolute">
                                <small>Since</small>
                                <h3 className="m-0">1994</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-12 mx-auto">
                    <div className="row">
                        <div className="how-it-works-section text-white text-center py-5">
                            <p className="text-danger fw-semibold mb-2">APPLY PROCESS</p>
                            <h2 className="fw-bold mb-5">How it works</h2>
                            <div className="container">
                                <div className="row justify-content-center">
                                    <div className="col-md-4 mb-4">
                                        <div className="box bg-dark-blue p-4 rounded">
                                            <i className="fa fa-search fa-3x mb-3"></i>
                                            <h5 className="fw-bold mt-3">1. Search a job</h5>
                                            <p>Sorem spsum dolor sit amsectetur adipiscing, seddo eiusmod tempor incididunt ut laborea.</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-4">
                                        <div className="box bg-dark-blue p-4 rounded">
                                            <i className="fa fa-file-alt fa-3x mb-3"></i>
                                            <h5 className="fw-bold mt-3">2. Apply for job</h5>
                                            <p>Sorem spsum dolor sit amsectetur adipiscing, seddo eiusmod tempor incididunt ut laborea.</p>
                                        </div>
                                    </div>
                                    <div className="col-md-4 mb-4">
                                        <div className="box bg-dark-blue p-4 rounded">
                                            <i className="fa fa-briefcase fa-3x mb-3"></i>
                                            <h5 className="fw-bold mt-3">3. Get your job</h5>
                                            <p>Sorem spsum dolor sit amsectetur adipiscing, seddo eiusmod tempor incididunt ut laborea.</p>
                                        </div>
                                    </div>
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
                                    <h5 className="fw-bold">#1 Jobs site in UK</h5>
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
                                    <h5 className="fw-bold">#1 Jobs site in UK</h5>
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
                                    <h5 className="fw-bold">#1 Jobs site in UK</h5>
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
            <Footer />
        </>
    )
}

export default About
