import React, { useState } from "react";

export default function CreateLinkForm() {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(null);
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus(null);
    setResponse(null);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url,
          code: code.trim() === "" ? undefined : code,
        }),
      });

      setStatus(res.status);
      const json = await res.json();
      setResponse(json);

      if (res.status === 201) {
        setUrl("");
        setCode("");
      }

    } catch (err) {
      setStatus(500);
      setResponse({ error: "Network error" });
    }

    setLoading(false);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg border mb-8">
      <h2 className="text-xl font-bold mb-4">Create Short Link (POST)</h2>

      <form className="space-y-4" onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Enter long URL"
          className="w-full border p-3 rounded-md focus:ring"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Custom code (optional, 6–8 chars)"
          className="w-full border p-3 rounded-md focus:ring"
          value={code}
          pattern="[A-Za-z0-9]{6,8}"
          onChange={(e) => setCode(e.target.value)}
        />

        <button
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Link"}
        </button>
      </form>

      {status && (
        <div
          className={`mt-4 p-3 rounded-lg ${
            status >= 200 && status < 300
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
