"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [referralLink, setReferralLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getSession();
      const user = data.session?.user;

      if (!user) {
        window.location.href = "/login";
        return;
      }

      const code = user.id.replaceAll("-", "").slice(0, 8).toUpperCase();
      const link = "http://localhost:3000/register?ref=" + code;

      setEmail(user.email || "");
      setName(user.user_metadata?.full_name || "Student");
      setReferralCode(code);
      setReferralLink(link);
      setLoading(false);
    }

    loadUser();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  async function copyLink() {
    await navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Student Dashboard</h1>
        <button onClick={handleLogout} className="text-cyan-400">
          Logout
        </button>
      </div>

      <div className="bg-slate-900 p-6 rounded-xl mb-6">
        <p className="text-slate-400">Welcome</p>
        <p className="text-xl font-semibold">{name}</p>
        <p className="text-slate-400">{email}</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="font-semibold mb-2">My Courses</h2>
          <p className="text-slate-400">Abhi koi course nahi hai.</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="font-semibold mb-2">Referral</h2>
          <p className="text-sm text-slate-400 mb-2">Aapka code</p>
          <p className="font-mono text-lg mb-3">{referralCode}</p>
          <p className="text-xs break-all text-slate-400 mb-3">{referralLink}</p>
          <button
            onClick={copyLink}
            className="bg-cyan-500 text-black px-4 py-2 rounded-lg font-semibold"
          >
            {copied ? "Copied" : "Copy Link"}
          </button>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h2 className="font-semibold mb-2">Wallet</h2>
          <p className="text-2xl font-bold">₹0</p>
        </div>
      </div>
    </main>
  );
}