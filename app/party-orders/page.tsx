"use client";

import React, { useState } from "react";
import { OUTLETS } from "@/lib/iraniData";
import { useOrder } from "@/context/OrderContext";

export default function PartyOrdersPage() {
  const { selectedOutlet, setSelectedOutletByArea } = useOrder();
  const [guestCount, setGuestCount] = useState(30);
  const [form, setForm] = useState({
    date: "",
    time: "10:30 AM",
    occasion: "Corporate Office Breakfast",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const chaiFlasks = Math.max(1, Math.ceil(guestCount / 12));
  const bunBoxes = Math.max(2, Math.ceil(guestCount / 6));
  const mawaBoxes = Math.max(1, Math.ceil(guestCount / 8));
  const estimatedTotal = chaiFlasks * 480 + bunBoxes * 310 + mawaBoxes * 380;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = selectedOutlet.phone.replace(/\D/g, "");
    const summary = `Hi Irani Café (${selectedOutlet.area})! Party / Group Order Enquiry:\n\n• Name: ${form.name}\n• Phone: ${form.phone}\n• Email: ${form.email}\n• Date & Time: ${form.date} at ${form.time}\n• Occasion: ${form.occasion}\n• Guests: ${guestCount} people\n• Suggested Catering Pack: ${chaiFlasks} Chai Flasks, ${bunBoxes} Bun Maska Boxes, ${mawaBoxes} Mawa Cake Boxes (~₹${estimatedTotal.toLocaleString("en-IN")})\n• Notes: ${form.message || "None"}`;
    window.open(
      `https://wa.me/${cleanPhone}?text=${encodeURIComponent(summary)}`,
      "_blank"
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
          Party Orders & Corporate Catering
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-bold text-[#1F1510] sm:text-5xl">
          Group Orders Made Effortless.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#574338] sm:text-base">
          We believe life is better shared with friends, family, and colleagues. Calculate your ideal spread of insulated Irani Chai flasks, fresh Bun Maska boxes, and Mawa Cake trays—and send your booking directly to your chosen Pune outlet.
        </p>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        {/* Left: Interactive Catering Package Estimator */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-3xl border border-[#1F1510]/15 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#8C5A19]">
                1. Estimate Guest Count
              </span>
              <span className="rounded-full bg-[#231712] px-3 py-1 text-xs font-extrabold text-[#F3D078]">
                {guestCount} Guests
              </span>
            </div>

            <input
              type="range"
              min={15}
              max={200}
              step={5}
              value={guestCount}
              onChange={(e) => setGuestCount(Number(e.target.value))}
              className="mt-4 w-full accent-[#231712]"
            />
            <div className="mt-1 flex justify-between text-[10px] font-semibold text-[#7A6254]">
              <span>15 Guests</span>
              <span>100 Guests</span>
              <span>200 Guests</span>
            </div>

            <div className="mt-6 border-t border-[#1F1510]/10 pt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#574338]">
                Recommended Irani Spread
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#1F1510]">
                <li className="flex justify-between">
                  <span>{chaiFlasks} × Insulated Chai Flasks (12 cups ea)</span>
                  <span className="font-bold">₹{(chaiFlasks * 480).toLocaleString("en-IN")}</span>
                </li>
                <li className="flex justify-between">
                  <span>{bunBoxes} × Fresh Bun Maska Boxes (6 pcs ea)</span>
                  <span className="font-bold">₹{(bunBoxes * 310).toLocaleString("en-IN")}</span>
                </li>
                <li className="flex justify-between">
                  <span>{mawaBoxes} × Wood-Fired Mawa Cake Trays</span>
                  <span className="font-bold">₹{(mawaBoxes * 380).toLocaleString("en-IN")}</span>
                </li>
              </ul>

              <div className="mt-5 flex items-baseline justify-between border-t border-[#1F1510]/10 pt-4">
                <span className="text-xs font-bold uppercase text-[#6E574B]">
                  Estimated Package
                </span>
                <span className="font-editorial text-3xl font-bold text-[#8C5A19]">
                  ~₹{estimatedTotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#B67B28]/30 bg-[#F3ECE0] p-6">
            <p className="font-editorial text-lg font-bold text-[#1F1510]">
              Need Berry Pulao or Kheema Trays?
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#574338]">
              Mention Chicken Kheema Pav, Berry Pulao handis, or Shrewsbury Biscuit gift tins in the notes—our kitchen prepares bulk orders with 4 hours notice.
            </p>
          </div>
        </div>

        {/* Right: Complete Group Order Booking Form */}
        <div className="rounded-3xl border border-[#1F1510]/15 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
          <h2 className="font-editorial text-2xl font-bold text-[#1F1510]">
            2. Event & Delivery Details
          </h2>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold text-[#4E3B31]">
                Fulfilling Outlet *
              </label>
              <select
                value={selectedOutlet.area}
                onChange={(e) => setSelectedOutletByArea(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm font-medium text-[#1F1510]"
              >
                {OUTLETS.map((o) => (
                  <option key={o.area} value={o.area}>
                    {o.area} ({o.phone})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3B31]">
                Occasion Type *
              </label>
              <select
                value={form.occasion}
                onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm font-medium text-[#1F1510]"
              >
                <option>Corporate Office Breakfast</option>
                <option>Team Evening Tea Break</option>
                <option>Birthday / Family Gathering</option>
                <option>College / Community Event</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3B31]">
                Event Date *
              </label>
              <input
                type="date"
                required
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F1510]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3B31]">
                Preferred Time *
              </label>
              <input
                type="text"
                required
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                placeholder="e.g. 10:30 AM"
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F1510]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3B31]">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Enter your name"
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F1510]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#4E3B31]">
                Mobile / WhatsApp No. *
              </label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F1510]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#4E3B31]">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F1510]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#4E3B31]">
                Custom Dishes or Delivery Instructions
              </label>
              <textarea
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Add Chicken Kheema Pav, Berry Pulao trays, or delivery address..."
                className="mt-1.5 w-full rounded-xl border border-[#1F1510]/20 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F1510]"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#231712] py-3.5 text-sm font-extrabold text-[#FAF6EE] transition hover:bg-[#3B281E]"
              >
                Submit Group Order to {selectedOutlet.area} Branch →
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}