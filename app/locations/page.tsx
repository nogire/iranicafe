"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { OUTLETS, Outlet } from "@/lib/iraniData";
import { useOrder } from "@/context/OrderContext";

export default function LocationsPage() {
  const [filterArea, setFilterArea] = useState("All");
  const [onlyOpenNow, setOnlyOpenNow] = useState(false);
  const [currentHour, setCurrentHour] = useState(16);
  const { selectedOutlet, setSelectedOutletByArea } = useOrder();

  useEffect(() => {
    const now = new Date();
    setCurrentHour(now.getHours() + now.getMinutes() / 60);
  }, []);

  const isOpen = (outlet: Outlet) => {
    if (outlet.closeHour >= 48) return true;
    const h = currentHour < 3 ? currentHour + 24 : currentHour;
    return h >= outlet.openHour && h <= outlet.closeHour;
  };

  const filteredOutlets = OUTLETS.filter((o) => {
    const matchesArea = filterArea === "All" || o.area === filterArea;
    const matchesOpen = !onlyOpenNow || isOpen(o);
    return matchesArea && matchesOpen;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1F1510]/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
            8 Café Locations Across Pune
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold text-[#1F1510] sm:text-5xl">
            Find Your Nearest Irani Café
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#574338]">
            Select any branch below to set it as your active takeaway outlet across the menu and party order pages.
          </p>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-[#1F1510]/15 bg-white px-4 py-2 text-xs font-bold text-[#1F1510]">
          <input
            type="checkbox"
            checked={onlyOpenNow}
            onChange={(e) => setOnlyOpenNow(e.target.checked)}
            className="accent-[#231712]"
          />
          <span>Show Open Now Only</span>
        </label>
      </div>

      {/* Area Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {["All", ...OUTLETS.map((o) => o.area)].map((area) => (
          <button
            key={area}
            onClick={() => setFilterArea(area)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filterArea === area
                ? "bg-[#231712] text-[#FAF6EE]"
                : "border border-[#1F1510]/15 bg-white text-[#4E3B31] hover:border-[#8C5A19]"
            }`}
          >
            {area}
          </button>
        ))}
      </div>

      {/* Outlet Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filteredOutlets.map((outlet) => {
          const open = isOpen(outlet);
          const isSelected = selectedOutlet.area === outlet.area;
          return (
            <div
              key={outlet.area}
              className={`flex flex-col justify-between rounded-3xl border bg-white p-7 shadow-xs transition ${
                isSelected
                  ? "border-[#231712] ring-2 ring-[#231712]"
                  : "border-[#1F1510]/10 hover:border-[#B67B28]"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      open ? "text-emerald-700" : "text-stone-500"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        open ? "bg-emerald-600" : "bg-stone-400"
                      }`}
                    />
                    {open ? `Open Now • ${outlet.hours}` : outlet.hours}
                  </span>

                  <div className="flex items-center gap-2">
                    {outlet.badge && (
                      <span className="rounded-full bg-[#B67B28]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#8C5A19]">
                        {outlet.badge}
                      </span>
                    )}
                    {isSelected && (
                      <span className="rounded-full bg-[#231712] px-2.5 py-0.5 text-[10px] font-bold text-[#F3D078]">
                        Active Branch
                      </span>
                    )}
                  </div>
                </div>

                <h2 className="mt-3 font-editorial text-3xl font-bold text-[#1F1510]">
                  Irani Café — {outlet.area}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#574338]">
                  {outlet.address}, Pune {outlet.pincode}
                </p>
                <p className="mt-3 text-sm font-bold text-[#1F1510]">
                  Direct Counter: <a href={`tel:${outlet.phone.replace(/\s+/g, "")}`} className="text-[#8C5A19] underline">{outlet.phone}</a>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1F1510]/10 pt-5">
                <div className="flex gap-2.5">
                  <button
                    onClick={() => setSelectedOutletByArea(outlet.area)}
                    className="rounded-full bg-[#231712] px-4 py-2 text-xs font-bold text-[#FAF6EE] transition hover:bg-[#3B281E]"
                  >
                    {isSelected ? "Selected Branch ✓" : "Order From This Branch"}
                  </button>
                  <Link
                    href="/menu"
                    onClick={() => setSelectedOutletByArea(outlet.area)}
                    className="rounded-full border border-[#1F1510]/20 px-4 py-2 text-xs font-bold text-[#1F1510] hover:border-[#8C5A19]"
                  >
                    Open Menu
                  </Link>
                </div>

                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(
                    `Irani Cafe ${outlet.area} Pune`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-bold text-[#8C5A19] underline underline-offset-4"
                >
                  Directions →
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}