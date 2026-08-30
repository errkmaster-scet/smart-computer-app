"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const UPI_ID = "smartcomputer25kv@axl";
const WHATSAPP = "917978278322";

const coursePrices: Record<string, { name: string; price: number }> = {
  dca: { name: "DCA", price: 2500 },
  pgdca: { name: "PGDCA", price: 8000 },
  "digital-skills": { name: "Digital Skills", price: 1500 },
};

export default function PayPage() {
  const [course, setCourse] = useState("dca");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const params = new URLSearchParams(window.location.search);
      setCourse(params.get("course") || "dca");

      const { data } = await supabase.auth.getSession();
      if (!data.session?.user) {
        window.location.href = "/login";
        return;
      }
      setEmail(data.session.user.email || "");
      setLoading(false);
    }
    load();
  }, []);

  const selected = coursePrices[course] || coursePrices.dca;
  const waText = encodeURIComponent(
    "I paid Rs " + selected.price + " for " + selected.name + ". Email: " + email
  );

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        Loading...
      </main>
    );
  }

  if (done) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
        <div className="bg-slate-900 p-8 rounded-2xl text-center max-w-md">
          <h1 className="text-2xl font-bold mb-3">Payment Request Sent</h1>
          <p className="text-slate-300 mb-6">
            UPI payment ke baad WhatsApp pe screenshot bhejo. Admin verify karega.
          </p>
          <a href="/dashboard" className="text-cyan-400">Dashboard</a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl">
        <h1 className="text-2xl font-bold mb-2">UPI Payment</h1>
        <p className="text-slate-400 mb-6">{email}</p>
        <p className="text-xl">{selected.name}</p>
        <p className="text-3xl font-bold text-cyan-400 mb-6">Rs {selected.price}</p>

        <p className="text-sm text-slate-400 mb-2">UPI ID</p>
        <p className="font-mono bg-slate-800 px-4 py-3 rounded-lg mb-4">{UPI_ID}</p>

        <p className="text-sm text-slate-400 mb-6">
          PhonePe / GPay / Paytm se is UPI pe amount bhejo. Phir screenshot WhatsApp karo.
        </p>

        <a
          href={"https://wa.me/" + WHATSAPP + "?text=" + waText}
          target="_blank"
          className="block text-center w-full bg-green-500 text-black py-3 rounded-lg font-semibold mb-3"
        >
          WhatsApp pe inform karo
        </a>

        <button
          type="button"
          onClick={() => setDone(true)}
          className="w-full bg-cyan-500 text-black py-3 rounded-lg font-semibold"
        >
          Maine pay kar diya
        </button>
      </div>
    </main>
  );
}