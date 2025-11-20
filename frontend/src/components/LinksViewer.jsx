import { useState } from "react";

export default function LinksViewer() {
  const [response, setResponse] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLinks = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch("http://localhost:5000/api/links");

      setStatus(res.status);

      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setError("Failed to connect to backend");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-6 border">
      <h2 className="text-2xl font-bold mb-4 text-gray-700">GET /api/links</h2>

      <button
        onClick={fetchLinks}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
      >
        Send GET Request
      </button>

      {loading && <p className="mt-4 text-gray-600">Loading...</p>}

      {status && (
        <p className="mt-4 font-semibold">
          Status:{" "}
          <span
            className={
              status >= 200 && status < 300
                ? "text-green-600"
                : "text-red-600"
            }
          >
            {status}
          </span>
        </p>
      )}

      {error && <p className="mt-3 text-red-600">{error}</p>}

      {response && (
        <pre className="mt-4 bg-gray-100 p-4 rounded-md overflow-x-auto text-sm border">
{JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  );
}
 