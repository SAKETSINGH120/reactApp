import React, { useEffect, useState } from "react";

export default function HomePage() {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchName = async () => {
      try {
        const response = await fetch("/api/name");
        if (!response.ok) throw new Error("Failed");
        const data = await response.json();
        setName(data.name);
      } catch {
        setError("");
      } finally {
        setLoading(false);
      }
    };

    fetchName();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f7fa] text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-semibold">My Website</h1>
          <nav className="space-x-6 text-sm">
            <a href="#" className="hover:text-blue-600">
              Home
            </a>
            <a href="#" className="hover:text-blue-600">
              About
            </a>
            <a href="#" className="hover:text-blue-600">
              Services
            </a>
            <a href="#" className="hover:text-blue-600">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center">
        <div className="text-center px-6">
          <h2 className="text-4xl font-bold mb-4">Welcome</h2>

          {error && <p className="text-red-500">{error}</p>}
          {!loading && !error && (
            <p className="text-lg text-green-600 font-medium mb-4">
              Hello, {name} 👋
            </p>
          )}
        </div>
      </section>

      <footer className="bg-white border-t">
        <div className="max-w-6xl mx-auto px-6 py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} My Website
        </div>
      </footer>
    </div>
  );
}
