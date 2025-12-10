import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../Components/Sidebar';
import Topbar from '../Components/Topbar';

const News = () => {
  const [newsList, setNewsList] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editId, setEditId] = useState(null);

  const fetchNews = async () => {
    const res = await axios.get('http://localhost:5000/api/customer/news');
    setNewsList(res.data);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newsData = {
      title,
      content,
      date: new Date().toISOString().split('T')[0],
    };

    try {
      if (editId) {
        await axios.put(`http://localhost:5000/api/customer/news/${editId}`, newsData);
      } else {
        await axios.post('http://localhost:5000/api/customer/news', newsData);
      }
      fetchNews();
      setTitle('');
      setContent('');
      setEditId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (news) => {
    setTitle(news.title);
    setContent(news.content);
    setEditId(news._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/customer/news/${id}`);
      fetchNews();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Topbar />
        <div className="container-fluid p-4">
          <h1 className="h3 mb-4 text-gray-800">Manage News</h1>

          <div className="card shadow mb-4">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">
                {editId ? 'Edit News' : 'Add News'}
              </h6>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="form-group mb-3">
                  <label>Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group mb-3">
                  <label>Content</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  {editId ? 'Update News' : 'Add News'}
                </button>
              </form>
            </div>
          </div>

          <div className="card shadow">
            <div className="card-header py-3">
              <h6 className="m-0 font-weight-bold text-primary">All News</h6>
            </div>
            <div className="card-body table-responsive">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Content</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {newsList.length > 0 ? (
                    newsList.map((news) => (
                      <tr key={news._id}>
                        <td>{news.title}</td>
                        <td>{news.content}</td>
                        <td>{news.date}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-warning me-2"
                            onClick={() => handleEdit(news)}
                          >
                            <i className="fas fa-edit"></i> Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(news._id)}
                          >
                            <i className="fas fa-trash"></i> Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center">No news found</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default News;
