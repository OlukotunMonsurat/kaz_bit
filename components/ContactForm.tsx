"use client";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import toast from "react-hot-toast";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!;
    const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!;
    const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!;

    // Basic validation (in case env vars are missing)
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      toast.error("EmailJS configuration is missing");
      return;
    }

    setLoading(true);
    setSuccess(false);

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        toast.success("Message sent successfully!");
        setSuccess(true);
        form.current?.reset();

        setTimeout(() => setSuccess(false), 3000);
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        toast.error("Failed to send message. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="relative max-w-xl mx-auto">
      {/* SUCCESS CHECKMARK */}
      {success && (
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-900 flex items-center justify-center animate-bounce shadow-lg">
            <span className="text-white text-3xl">✓</span>
          </div>
        </div>
      )}

      {/* FORM */}
      <form
        ref={form}
        onSubmit={sendEmail}
        className="space-y-4 bg-gradient-to-br from-blue-900/40 to-[#0a192f] border border-white/10 p-8 rounded-2xl shadow-2xl"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Full Name"
          required
          className="w-full p-3 bg-blue-900 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <input
          type="email"
          name="user_email"
          placeholder="Email Address"
          required
          className="w-full p-3 bg-blue-900 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <textarea
          name="message"
          placeholder="How can we help?"
          required
          className="w-full p-3 bg-blue-900 border border-white/20 text-white rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded transition shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading && (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
          )}
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}