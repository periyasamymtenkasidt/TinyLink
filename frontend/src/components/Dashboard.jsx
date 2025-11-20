import React, { useEffect, useState } from "react";
import { listLinks, deleteLink } from "../api";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [status, setStatus] = useState(null);
  const [msg, setMsg] = useState("");

  async function loadLinks() {
    try {
      const data = await listLinks();
      setLinks(data);
    } catch (err) {
      setStatus(500);
      setMsg("❌ Failed to load links");
    }
  }

  useEffect(() => {
    loadLinks();
  }, []);

  const handleDelete = async (code) => {
    try {
      await deleteLink(code);
      setStatus(204);
      setMsg(`🗑️ Deleted link: ${code}`);
      setLinks(links.filter((l) => l.code !== code));
    } catch (e) {
      setStatus(e?.status || 500);
      setMsg(`❌ Delete failed (${e?.status})`);
    }
  };

  return (
    <div>

      {status && (
        <div
          className={`mb-4 p-3 rounded-lg ${
            status >= 200 && status < 300
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          <strong>Status: {status}</strong> — {msg}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full bg-white rounded-lg shadow-md overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Code</th>
              <th className="p-3 text-left">URL</th>
              <th className="p-3 text-left">Clicks</th>
              <th className="p-3 text-left">Last Clicked</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {links.map((l) => (
              <tr key={l.code} className="border-b hover:bg-gray-50">
                <td className="p-3 font-semibold">{l.code}</td>
                <td className="p-3 truncate max-w-xs">{l.url}</td>
                <td className="p-3">{l.clicks}</td>
                <td className="p-3">
                  {l.last_clicked
                    ? new Date(l.last_clicked).toLocaleString()
                    : "—"}
                </td>

                <td className="p-3 space-x-3">
                  <Link
                    to={`/code/${l.code}`}
                    className="text-blue-600 hover:underline"
                  >
                    Stats
                  </Link>

                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => handleDelete(l.code)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {links.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">
                  No links available. Add one above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
