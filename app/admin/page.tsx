"use client";

import { useState } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [ok, setOk] = useState(false);
  const [error, setError] = useState("");

  function handleLogin() {
    if (password === "scet2026") {
      setOk(true);
      setError("");
    } else {
      setError("Galat password");
    }
  }

  if (!ok) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl">
          <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
          <input
            type="password"
            placeholder="Admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-slate-800 outline-none mb-4"
          />
          <button
            type="button"
            onClick={handleLogin}
            className="w-full bg-cyan-500 text-black py-3 rounded-lg font-semibold"
          >
            Enter
          </button>
          {error && <p className="text-red-400 mt-3">{error}</p>}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Admin Panel</h1>
      <p className="text-slate-400 mb-8">Smart Computer Educational Trust</p>

      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-slate-900 p-6 rounded-xl">
          <p className="text-slate-400">Courses</p>
          <p className="text-3xl font-bold">3</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl">
          <p className="text-slate-400">Students</p>
          <p className="text-3xl font-bold">1+</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-xl">
          <p className="text-slate-400">Payments</p>
          <p className="text-3xl font-bold">Rs 0</p>
        </div>
      </div>

      <div className="bg-slate-900 p-6 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Courses</h2>
        <p>DCA — Rs 2500</p>
        <p>PGDCA — Rs 8000</p>
        <p>Digital Skills — Rs 1500</p>
      </div>

      <a href="/" className="inline-block mt-6 text-cyan-400">
        Home
      </a>
    </main>
  );
}