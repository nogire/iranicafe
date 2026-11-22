"use client";

import React, { useState } from "react";
import {
  IRANI_MENU,
  MENU_CATEGORIES,
  MenuCategory,
  OUTLETS,
} from "@/lib/iraniData";
import { useOrder } from "@/context/OrderContext";

export default function MenuPage() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");
  const [search, setSearch] = useState("");
  const {
    selectedOutlet,
    setSelectedOutletByArea,
    cart,
    addToCart,
    removeFromCart,
    totalItems,
    subtotal,
    setDrawerOpen,
  } = useOrder();

  const visibleCategories =
    selectedCategory === "All"
      ? MENU_CATEGORIES.filter((c): c is Exclude<MenuCategory, "All"> => c !== "All")
      : [selectedCategory];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-[#1F1510]/10 pb-8 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
            100% Original • Authentic Iranian & Pune Classics
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-bold text-[#1F1510] sm:text-5xl">
            Complete Menu & Prices
          </h1>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <select
            value={selectedOutlet.area}
            onChange={(e) => setSelectedOutletByArea(e.target.value)}
            aria-label="Select Branch"
            className="rounded-full border border-[#1F1510]/20 bg-white px-4 py-2 text-xs font-bold text-[#1F1510]"
          >
            {OUTLETS.map((o) => (
              <option key={o.area} value={o.area}>
                Ordering From: {o.area}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chai, bun maska, kheema..."
            className="w-full rounded-full border border-[#1F1510]/20 bg-white px-4 py-2 text-xs text-[#1F1510] sm:w-60"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              selectedCategory === cat
                ? "bg-[#231712] text-[#FAF6EE]"
                : "border border-[#1F1510]/15 bg-white text-[#4E3B31] hover:border-[#8C5A19]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Categorized Sections */}
      <div className="mt-10 space-y-12">
        {visibleCategories.map((category) => {
          const items = IRANI_MENU.filter(
            (item) =>
              item.category === category &&
              item.name.toLowerCase().includes(search.toLowerCase())
          );
          if (items.length === 0) return null;

          return (
            <section key={category}>
              <div className="mb-4 flex items-center justify-between border-b border-[#1F1510]/15 pb-2">
                <h2 className="font-editorial text-2xl font-bold text-[#1F1510]">
                  {category}
                </h2>
                <span className="text-xs font-semibold text-[#6E574B]">
                  {items.length} items
                </span>
              </div>

              <div className="divide-y divide-[#1F1510]/10 rounded-2xl border border-[#1F1510]/10 bg-white">
                {items.map((item) => {
                  const qty = cart[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-editorial text-lg font-bold text-[#1F1510]">
                            {item.name}
                          </span>
                          {item.tag && (
                            <span className="rounded bg-[#B67B28]/15 px-2 py-0.5 text-[10px] font-bold text-[#8C5A19]">
                              {item.tag}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#574338]">
                          {item.desc}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-4">
                        <span className="text-base font-extrabold text-[#8C5A19]">
                          ₹{item.price}
                        </span>

                        {qty === 0 ? (
                          <button
                            onClick={() => addToCart(item.id)}
                            className="rounded-full border border-[#231712] px-4 py-1.5 text-xs font-bold text-[#231712] transition hover:bg-[#231712] hover:text-[#FAF6EE]"
                          >
                            + Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 rounded-full bg-[#231712] px-3 py-1 text-[#FAF6EE]">
                            <button onClick={() => removeFromCart(item.id)} className="px-1 text-xs font-bold">
                              −
                            </button>
                            <span className="text-xs font-extrabold">{qty}</span>
                            <button onClick={() => addToCart(item.id)} className="px-1 text-xs font-bold">
                              +
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Floating Bottom Checkout Pill */}
      {totalItems > 0 && (
        <div className="fixed bottom-5 left-4 right-4 z-40 mx-auto max-w-md">
          <button
            onClick={() => setDrawerOpen(true)}
            className="flex w-full items-center justify-between rounded-2xl bg-[#231712] px-5 py-3.5 text-[#FAF6EE] shadow-2xl"
          >
            <span className="text-sm font-bold">
              {totalItems} {totalItems === 1 ? "Item" : "Items"} • ₹{subtotal} ({selectedOutlet.area})
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F3D078]">
              Review Bag →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}