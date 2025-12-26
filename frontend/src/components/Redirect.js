import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function Redirect() {
  const { shortCode } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const redirect = async () => {
      try {
        // Fetch the URL data and redirect
        const urlResponse = await axios.get(`${API_BASE_URL}/urls/${shortCode}`);
        const originalUrl = urlResponse.data.originalUrl;
        
        // Increment click count by calling the redirect endpoint (fire and forget)
        // This will increment the counter even though we handle redirect manually
        fetch(`${API_BASE_URL}/urls/${shortCode}/redirect`, { 
          method: 'GET',
          redirect: 'manual' 
        }).catch(() => {
          // Ignore errors - we're just using this to increment the counter
        });
        
        // Redirect to original URL
        window.location.href = originalUrl;
      } catch (err) {
        if (err.response?.status === 404) {
          setError('URL not found');
        } else {
          setError('Failed to redirect');
        }
        setLoading(false);
      }
    };

    redirect();
  }, [shortCode]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <a
            href="/"
            className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Go Home
          </a>
        </div>
      </div>
    );
  }

  return null;
}

export default Redirect;

