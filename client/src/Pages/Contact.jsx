import React, { useState } from 'react'
import axios from 'axios'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        subject: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/contact', formData);
            alert('Message sent successfully!');
            setFormData({ name: '', subject: '', email: '', message: '' });
        } catch (err) {
            alert('Error sending message.');
        }
    };

    return (
        <>
            <Navbar />
            {/* Contact Form */}
            <div className="row mt-4">
                <div className="col-sm-10 mx-auto">
                    <div className="row bg-light shadow-lg">
                        <div className="col-sm-12 p-5">
                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-sm-6">
                                        <input type="text" name="name" placeholder="Your Name"
                                            value={formData.name} onChange={handleChange}
                                            className="form-control p-3 rounded-0" required />
                                    </div>
                                    <div className="col-sm-6">
                                        <input type="text" name="subject" placeholder="Your Subject"
                                            value={formData.subject} onChange={handleChange}
                                            className="form-control p-3 rounded-0" required />
                                    </div>
                                </div>
                                <div className="row mt-3">
                                    <div className="col-sm-12">
                                        <input type="email" name="email" placeholder="Your Email"
                                            value={formData.email} onChange={handleChange}
                                            className="form-control p-3 rounded-0" required />
                                    </div>
                                </div>
                                <div className="row mt-3">
                                    <div className="col-sm-12">
                                        <textarea name="message" rows={5} placeholder="Your Message"
                                            value={formData.message} onChange={handleChange}
                                            className="form-control p-3 rounded-0" required />
                                    </div>
                                </div>
                                <button type="submit" className="btn btn-primary mt-3 rounded-0">Submit Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default Contact
