const API_BASE = 'http://localhost:5000';

async function createLink(payload) {
  const res = await fetch(`${API_BASE}/api/links`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw { status: res.status, body: data };
  return data;
}

async function listLinks() {
  const res = await fetch(`${API_BASE}/api/links`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

async function getLink(code) {
  const res = await fetch(`${API_BASE}/api/links/${code}`);
  if (!res.ok) throw { status: res.status };
  return res.json();
}

async function deleteLink(code) {
  const res = await fetch(`${API_BASE}/api/links/${code}`, { method: 'DELETE' });
  if (res.status === 204) return;
  const body = await res.json();
  throw { status: res.status, body };
}

export { createLink, listLinks, getLink, deleteLink };
