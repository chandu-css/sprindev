"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSent(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          organization,
          message,
        }),
      });

      const data = await response.json();
      setLoading(false);

      if (data.success) {
        setSent(true);

        setName("");
        setEmail("");
        setOrganization("");
        setMessage("");
      } else {
        setSent(false);
        alert("Failed to send message ❌");
      }
    } catch (error) {
      setLoading(false);
      setSent(false);
      alert("Something went wrong ❌");
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <h1 className="mb-4 text-5xl font-bold">Contact Us</h1>

      <p className="mb-10 text-gray-400">
        Let’s build something great together.
      </p>

      {/* 🌟 SUCCESS CARD */}
      {sent && (
        <div className="mb-8 rounded-2xl border border-green-500/30 bg-green-500/10 p-5 text-green-200 shadow-lg animate-pulse">
          <h3 className="text-lg font-semibold">Message sent 🚀</h3>
          <p className="text-sm opacity-80">
            Your message has been delivered successfully. We’ll get back to you soon.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full rounded-xl bg-white/5 p-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-xl bg-white/5 p-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          placeholder="Organization"
          className="w-full rounded-xl bg-white/5 p-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          placeholder="Message"
          className="w-full rounded-xl bg-white/5 p-4 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white disabled:opacity-50 hover:bg-blue-700 transition"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}