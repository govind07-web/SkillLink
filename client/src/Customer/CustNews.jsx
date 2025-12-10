import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CustSidebar from '../Components/CustSidebar';
import CustTopbar from '../Components/CustTopbar';

function CustNews() {
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/customer/news');
        setNewsList(res.data);
      } catch (err) {
        console.error('Error fetching news:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="d-flex">
      <CustSidebar />

      <div className="flex-grow-1">
        <CustTopbar />

        <div className="container p-4">
          <h2 className="mb-4">Latest News & Updates</h2>

          {loading ? (
            <p>Loading news...</p>
          ) : newsList.length === 0 ? (
            <div className="alert alert-warning">No news available.</div>
          ) : (
            <div className="row">
              {newsList.map((news, index) => (
                <div className="col-md-6 mb-4" key={index}>
                  <div className="card shadow-sm h-100">
                    <div className="card-body">
                      <h5 className="card-title text-primary">{news.title}</h5>
                      <p className="card-text">{news.content}</p>
                      <p className="text-muted small">Published on: {news.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustNews;
