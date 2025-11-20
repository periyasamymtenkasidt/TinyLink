import React, { useState } from "react";

export default function ViewLinkByCode() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(null);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchLink = async () => {
    setStatus(null);
    setResponse(null);
    setLoading(true);

    try {
      const res = await fetch(`http://localhost:5000/api/links/${code}`);
      setStatus(res.status);
      const json = await res.json();
      setResponse(json);

    } catch (err) {
      setStatus(500);
      setResponse({ error: "Network error" });
    }

    setLoading(false);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border mb-8">
      <h2 className="text-xl font-bold mb-4">Fetch Link by Code (GET)</h2>

      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Enter link code (e.g., google1)"
          className="flex-1 border p-3 rounded-md"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          onClick={fetchLink}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-md"
          disabled={loading}
        >
          Get
        </button>
      </div>

      {status && (
        <div
          className={`mt-4 p-3 rounded-lg ${
            status === 200
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          <strong>Status: {status}</strong>
        </div>
      )}

      {response && (
        <pre className="mt-4 bg-gray-100 p-4 rounded-md text-sm overflow-x-auto border">
{JSON.stringify(response, null, 2)}
        </pre>
      )}
    </div>
  );
}
