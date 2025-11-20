import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CreateLinkForm from "./components/CreateLinkForm";
import ViewLinkByCode from "./components/ViewLinkByCode";
import StatsPage from './components/StatsPage';
import LinksViewer from "./components/LinksViewer";

function App() {
  return (
    <BrowserRouter>

      {/* HEADER */}
      <header className="bg-blue-600 text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">
            <Link to="/" className="hover:text-gray-200 transition">
              TinyLink
            </Link>
          </h1>

          <nav className="space-x-6 text-lg">
            <Link to="/" className="hover:text-gray-200 transition">Dashboard</Link>
            <Link to="/create" className="hover:text-gray-200">Create</Link>
            <Link to="/view" className="hover:text-gray-200">Get Link</Link>
             <Link to="/links" className="hover:text-gray-200 transition">View Links</Link>
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-5xl mx-auto px-4 py-8">

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/links" element={<LinksViewer />} />
          <Route path="/create" element={<CreateLinkForm />} />
            <Route path="/view"  element={<ViewLinkByCode />} />
          <Route path="/code/:code" element={<StatsPage />} />
        </Routes>

      </main>

      {/* FOOTER */}
      <footer className="bg-gray-100 text-gray-700 py-4 mt-10 border-t">
        <div className="max-w-5xl mx-auto text-center text-sm">
          TinyLink — simple, fast & modern URL shortener
        </div>
      </footer>

    </BrowserRouter>
  );
}

export default App;
