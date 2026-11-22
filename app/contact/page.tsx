"use client";

import React, { useState } from "react";
import { OUTLETS } from "@/lib/iraniData";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
          Get In Touch
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-bold text-[#1F1510] sm:text-5xl">
          Contact Irani Café Pune
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#574338] sm:text-base">
          Have feedback about your visit, a corporate tie-up proposal, or a bulk bakery request? Reach out directly to our team or call any of our 8 Pune counters.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Direct Branch Directory */}
        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-editorial text-2xl font-bold text-[#1F1510]">
            Direct Branch Numbers
          </h2>
          <div className="divide-y divide-[#1F1510]/10 rounded-2xl border border-[#1F1510]/10 bg-white">
            {OUTLETS.map((o) => (
              <div key={o.area} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="font-editorial text-base font-bold text-[#1F1510]">
                    {o.area}
                  </p>
                  <p className="text-[11px] text-[#7A6254]">{o.hours}</p>
                </div>
                <a
                  href={`tel:${o.phone.replace(/\s+/g, "")}`}
                  className="text-xs font-bold text-[#8C5A19] hover:underline"
                >
                  {o.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-3xl border border-[#1F1510]/15 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
          {submitted ? (
            <div className="py-12 text-center">
              <p className="font-editorial text-2xl font-bold text-[#8C5A19]">
                Thank You for Writing to Us
              </p>
              <p className="mt-2 text-sm text-[#574338]">
                Our Pune hospitality team has received your note and will respond shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full bg-[#231712] px-6 py-2.5 text-xs font-bold text-[#FAF6EE]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="space-y-5"
            >
              <h2 className="font-editorial text-2xl font-bold text-[#1F1510]">
                Send Us a Message
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#4E3B31]">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4E3B31]">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4E3B31]">Subject *</label>
                <select className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm font-medium">
                  <option>General Enquiry / Guest Feedback</option>
                  <option>Corporate & Office Tie-Up</option>
                  <option>Bakery Bulk Order</option>
                  <option>Media & Collaborations</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4E3B31]">Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can our team help you?"
                  className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#231712] py-3.5 text-sm font-extrabold text-[#FAF6EE] transition hover:bg-[#3B281E]"
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}