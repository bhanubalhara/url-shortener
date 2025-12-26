import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UrlForm from './UrlForm';
import UrlList from './UrlList';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Home() {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUrls = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/urls`);
      setUrls(response.data);
    } catch (error) {
      console.error('Error fetching URLs:', error);
    }
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  const handleShorten = async (originalUrl) => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/urls/shorten`, {
        originalUrl
      });
      await fetchUrls();
      return response.data;
    } catch (error) {
      console.error('Error shortening URL:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              URL Shortener
            </h1>
            <p className="text-gray-600 text-lg">
              Shorten your long URLs and track clicks
            </p>
          </header>

          <UrlForm onShorten={handleShorten} loading={loading} />

          <UrlList urls={urls} />
        </div>
      </div>
    </div>
  );
}

export default Home;

