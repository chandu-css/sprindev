"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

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
      alert("Message sent successfully 🚀");
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
    } else {
      alert("Failed to send message ❌");
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-6 py-24">
      <h1 className="mb-4 text-5xl font-bold">Contact Us</h1>

      <p className="mb-10 text-gray-400">
        Let's build something great together.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <input
          value={organization}
          onChange={(e) => setOrganization(e.target.value)}
          placeholder="Organization"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          placeholder="Message"
          className="w-full rounded-xl bg-white/5 p-4"
        />

        <button
          disabled={loading}
          className="rounded-xl bg-blue-600 px-6 py-3 disabled:opacity-50"
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}