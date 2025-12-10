import React, { useEffect } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Aos from 'aos';

const JobCategory = () => {
     useEffect(() => {
            Aos.init();
          }, []);
    return (
        <>
            <Navbar />
            <div className="row about py-5">
                <div className="col-sm-10 mx-auto">
                    <div className="row mt-4">
                        <div className="col-sm-6">
                            <div className="position-relative">
                                <h1 className="text-light fw-bold about_title">Job Catagories</h1>
                            </div>
                            <p className="text-light mt-4">
                                Business plan draws on a wide range of knowledge from different
                                business disciplines. Business draws on a wide range of different
                                business .
                            </p>
                            <div className="mt-4">
                                <a
                                    href="./Index.html"
                                    className="text-decoration-none text-light fw-bold"
                                >
                                    Home |{" "}
                                </a>
                                <a
                                    href="./JobCatagories.html"
                                    className="text-decoration-none text-light fw-bold"
                                >
                                    {" "}
                                    Categories
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="row mt-3 py-5">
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
       <div className="row mt-3">
  <div className="col-sm-10 mx-auto">
    <div className="row">
      <div className="col-sm-6">
        <h2 className="fw-bold">Browse All Categories</h2>
      </div>
    </div>

    <div className="row mt-3 bg-primary">
      <div className="col-sm-12 text-light py-2 px-4 rounded-2">
        <span className="fs-4"><b>General Labour Jobs</b></span>
        <span>(20+ Sub Categories)</span>
      </div>
    </div>

    <div className="row">
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Construction Labour</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Road Worker</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Warehouse Helper</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Factory Worker</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Gardener</a></li>
        </ul>
      </div>
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Farm Labour</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Brick Kiln Worker</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Street Vendor</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Porter / Coolie</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Miner</a></li>
        </ul>
      </div>
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Sanitation Worker</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Scrap Collector</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Rikshaw Puller</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Construction Assistant</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Loading/Unloading Worker</a></li>
        </ul>
      </div>
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Delivery Boy (Local)</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Sweeper</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Helper (Mechanic/Electrician)</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Security Guard</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Manual Scavenger</a></li>
        </ul>
      </div>
    </div>

    <div className="row mt-3 bg-primary">
      <div className="col-sm-12 text-light py-2 px-4 rounded-2">
        <span className="fs-4"><b>Domestic & Support Jobs</b></span>
        <span>(20+ Sub Categories)</span>
      </div>
    </div>

    <div className="row">
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">House Maid</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Cook (Home)</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Nanny / Babysitter</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Dishwasher</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Caretaker (Elderly)</a></li>
        </ul>
      </div>
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Car Washer</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Watchman</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Peon / Office Boy</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Tea Maker</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Driver (Home)</a></li>
        </ul>
      </div>
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Lift Operator</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Cleaner (Apartment)</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Bell Boy</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Janitor</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Helper (Kitchen)</a></li>
        </ul>
      </div>
      <div className="col-sm-3 col-6">
        <ul className="list-unstyled catagary_job">
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Hotel Room Cleaner</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Laundry Worker</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Pantry Boy</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Ayah</a></li>
          <li className="my-2 border border-1 p-2 px-3"><a href="#" className="text-decoration-none">Dog Walker</a></li>
        </ul>
      </div>
    </div>
  </div>
</div>


            <Footer />
        </>
    )
}

export default JobCategory
