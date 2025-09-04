import { useState } from "react";

export const UrlShortener = () => {
  const [url, setUrl] = useState("");
  const [links, setLinks] = useState([]);

  // Dummy function to generate a short URL
  const generateShortUrl = (url) => {
    return "https://sho.rt/" + Math.random().toString(36).substring(7);
  };

  // Dummy function for source detection
  const getSource = () => {
    return "Web";
  };

  // Dummy function for geo location
  const getGeoLocation = () => {
    return "India";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url) return;
    const newLink = {
      original: url,
      short: generateShortUrl(url),
      timestamp: new Date().toLocaleString(),
      source: getSource(),
      geo: getGeoLocation(),
    };
    setLinks([newLink, ...links]);
    setUrl("");
  };

  return (
    <div className="max-w-xl mx-auto mt-8 p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">URL Shortener</h2>
      <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
        <input
          type="text"
          value={url}
          onChange={e => setUrl(e.target.value)}
          placeholder="Paste your URL here"
          className="flex-1 border px-2 py-1 rounded"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-1 rounded">
          Shorten
        </button>
      </form>
      <div>
        <h3 className="font-semibold mb-2">Shortened Links</h3>
        <table className="w-full text-left border">
          <thead>
            <tr>
              <th className="border px-2 py-1">Short URL</th>
              <th className="border px-2 py-1">Original URL</th>
              <th className="border px-2 py-1">Timestamp</th>
              <th className="border px-2 py-1">Source</th>
              <th className="border px-2 py-1">Geo Location</th>
            </tr>
          </thead>
          <tbody>
            {links.map((link, idx) => (
              <tr key={idx}>
                <td className="border px-3 py-1">
                  <a href={link.short} target="_blank" rel="noopener noreferrer">{link.short}</a>
                </td>
                <td className="border px-3 py-1">{link.original}</td>
                <td className="border px-3 py-1">{link.timestamp}</td>
                <td className="border px-3 py-1">{link.source}</td>
                <td className="border px-3 py-1">{link.geo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};