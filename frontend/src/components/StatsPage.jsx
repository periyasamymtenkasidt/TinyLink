import React, { useEffect, useState } from "react";
import { getLink } from "../api";
import { useParams, Link } from "react-router-dom";

export default function StatsPage() {
  const { code } = useParams();
  const [data, setData] = useState(null);
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const res = await getLink(code);
        setData(res);
        setStatus(200);
        setMsg("Loaded successfully");
      } catch (err) {
        setStatus(err?.status || 500);
        setMsg("Could not load stats");
      }
    })();
  }, [code]);

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4">Stats for {code}</h2>

      {status && (
        <div
          className={`mb-4 p-3 rounded-lg ${
            status === 200
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          <strong>Status: {status}</strong> — {msg}
        </div>
      )}

      {data && (
        <>
          <p><strong>Target URL:</strong> <a className="text-blue-600 underline" href={data.url}>{data.url}</a></p>
          <p><strong>Clicks:</strong> {data.clicks}</p>
          <p><strong>Created:</strong> {new Date(data.created_at).toLocaleString()}</p>
          <p><strong>Last Clicked:</strong> {data.last_clicked ? new Date(data.last_clicked).toLocaleString() : "Never"}</p>
        </>
      )}

      <Link to="/" className="block mt-4 text-blue-600 underline">
        ← Back to Dashboard
      </Link>
    </div>
  );
}
