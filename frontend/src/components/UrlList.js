import React from 'react';

function UrlList({ urls }) {
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  if (urls.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        <p className="text-gray-500">No URLs shortened yet. Create your first short URL above!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent URLs</h2>
      <div className="space-y-4">
        {urls.map((url) => (
          <div
            key={url.shortCode}
            className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-500 mb-1">Original URL</p>
                <p className="text-gray-800 truncate font-mono text-sm">{url.originalUrl}</p>
                <p className="text-sm text-gray-500 mt-2 mb-1">Short URL</p>
                <p className="text-blue-600 font-mono text-sm">{url.shortUrl}</p>
              </div>
              <div className="flex flex-col md:items-end gap-2">
                <div className="text-center md:text-right">
                  <p className="text-2xl font-bold text-blue-600">{url.clicks}</p>
                  <p className="text-xs text-gray-500">clicks</p>
                </div>
                <button
                  onClick={() => copyToClipboard(url.shortUrl)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors text-sm"
                >
                  Copy
                </button>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-400">
                Created: {new Date(url.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UrlList;

