"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IRANI_MENU } from "@/lib/iraniData";
import { useOrder } from "@/context/OrderContext";

const FAVOURITES = IRANI_MENU.filter((i) => i.featured);

const BAKERY_ITEMS = [
  {
    id: "mawa-cake",
    name: "Cardamom Mawa Cake",
    tagline: "Wood-Fired Oven Signature",
    desc: "Slow-reduced milk solids folded into a golden batter scented with green cardamom pods. Crisp caramelized edges with a soft, melt-in-the-mouth crumb.",
    pairing: "Best paired with Signature Irani Chai or Rose & Saffron Black Tea",
    price: "₹75 / Slice • ₹320 / Box",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "bun-maska",
    name: "Hearth-Baked Bun & Brun Maska",
    tagline: "Pulled Hot Every Hour",
    desc: "Pillowy sweet milk buns and crusty broon bread baked in our traditional brick oven, generously layered with house-whipped white maska.",
    pairing: "Dipped straight into piping hot Pani-Kam Irani Chai",
    price: "₹55 Bun Maska • ₹60 Crispy Brun Maska",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85",
  },
  {
    id: "coconut-cake",
    name: "Rose & Coconut Sponge",
    tagline: "The Pink of Health",
    desc: "Delicate rose-tinted sponge cake crowned with fresh whipped cream and toasted coconut shavings—a childhood favorite across Pune.",
    pairing: "Pairs best with Classic Filter Coffee",
    price: "₹80 / Slice • ₹340 / Box",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1100&q=85",
  },
];

export default function HomePage() {
  const [selectedBakery, setSelectedBakery] = useState(BAKERY_ITEMS[0]);
  const { addToCart, setDrawerOpen } = useOrder();

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative flex min-h-[80vh] flex-col justify-between overflow-hidden bg-[#1E140F] text-[#FAF6EE]">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=85"
          alt="Irani Cafe Pune"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E140F]/70 via-[#1E140F]/55 to-[#1E140F]/90" />

        <div className="relative z-10 mx-auto my-auto flex max-w-3xl flex-col items-center px-4 py-16 text-center">
          <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#FAF6EE] p-3 shadow-2xl ring-4 ring-[#D4A24C]/40 sm:h-32 sm:w-32">
            <svg viewBox="0 0 64 64" className="h-16 w-16 fill-[#3B1E14]" aria-hidden="true">
              <path d="M32 6c-2.2 0-4 1.8-4 4 0 1.5.8 2.8 2 3.5V16h-6c-2.2 0-4 1.8-4 4v3c-4.4 2.2-7 6.8-7 12 0 6.5 4.2 12 10 13.6V52h-5v4h28v-4h-5v-3.4c5.8-1.6 10-7.1 10-13.6 0-5.2-2.6-9.8-7-12v-3c0-2.2-1.8-4-4-4h-6v-2.5c1.2-.7 2-2 2-3.5 0-2.2-1.8-4-4-4zm-13 28h-4v3h4v-3z" />
            </svg>
            <span className="mt-0.5 text-[8px] font-extrabold tracking-[0.18em] text-[#3B1E14]">
              IRANI CAFE
            </span>
          </div>

          <h1 className="mt-6 font-editorial text-4xl font-bold tracking-[0.16em] text-white sm:text-6xl">
            IRANI CAFE
          </h1>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.35em] text-[#F3D078] sm:text-sm">
            100% Original • Pune
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
            From your morning Irani Chai & wood-fired Bun Maska to late-night Berry Pulao—serving 8 neighborhoods across Pune since 2016.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/menu"
              className="rounded-full bg-[#D4A24C] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A110C] transition hover:bg-[#E8BA66] sm:text-sm"
            >
              Explore Full Menu →
            </Link>
            <Link
              href="/locations"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-xs transition hover:border-[#F3D078] hover:text-[#F3D078] sm:text-sm"
            >
              Find Nearest Outlet (8)
            </Link>
          </div>
        </div>

        <div className="relative z-10 border-t border-white/15 bg-black/45 py-3.5">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 text-[10px] font-bold uppercase tracking-[0.22em] text-[#F3D078] sm:text-xs">
            <span>No Reservation</span>
            <span>•</span>
            <span>No Bargaining</span>
            <span>•</span>
            <span>No Asking Recipe</span>
            <span>•</span>
            <span>No One By Two</span>
            <span>•</span>
            <span>No Swearing</span>
          </div>
        </div>
      </section>

      {/* HERITAGE / ABOUT SECTION (Integrated cleanly in Index) */}
      <section className="border-b border-[#1F1510]/10 bg-[#FAF6EE] py-20 sm:py-26">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="col-span-7 overflow-hidden rounded-2xl border border-[#1F1510]/10 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=85"
                alt="Signature Irani Chai"
                className="h-[360px] w-full object-cover sm:h-[420px]"
              />
            </div>
            <div className="col-span-5 flex flex-col justify-between gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#1F1510]/10 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=85"
                  alt="Bentwood Chairs"
                  className="h-[210px] w-full object-cover sm:h-[245px]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center rounded-2xl border border-[#B67B28]/30 bg-white p-5">
                <p className="font-editorial text-3xl font-bold text-[#8C5A19]">
                  Est. 2016
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#574338]">
                  Founded by Mr. Reza & Sayed Mohammed Reza in Pune.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
              Our Story
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold leading-tight text-[#1F1510] sm:text-5xl">
              From Breakfast to Breaks, Your Favourite Go-To Place.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4E3B31]">
              We promise a wholesome experience with delicious, pocket-friendly meals—a warm tribute to classic Persian-Pune café culture with Bentwood chairs, marble-top tables, and slow-brewed Irani Chai.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#1F1510]/10 py-5">
              <div>
                <p className="font-editorial text-2xl font-bold text-[#1F1510] sm:text-3xl">8</p>
                <p className="text-xs text-[#6E574B]">Pune Branches</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-bold text-[#1F1510] sm:text-3xl">3:00 AM</p>
                <p className="text-xs text-[#6E574B]">Earliest Opening</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-bold text-[#1F1510] sm:text-3xl">4.2 ★</p>
                <p className="text-xs text-[#6E574B]">7,600+ Reviews</p>
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/locations"
                className="rounded-full bg-[#231712] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FAF6EE] hover:bg-[#3B281E]"
              >
                Explore All 8 Outlets →
              </Link>
              <Link
                href="/party-orders"
                className="rounded-full border border-[#231712]/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#1F1510] hover:border-[#8C5A19]"
              >
                Plan a Party Order
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WOOD-FIRED BAKERY SHOWCASE */}
      <section className="border-b border-[#1F1510]/10 bg-[#F3ECE0] py-20 sm:py-26">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
                In-House Wood-Fired Bakery
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#1F1510] sm:text-5xl">
                Baked Fresh Every Morning.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {BAKERY_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedBakery(item)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    selectedBakery.id === item.id
                      ? "bg-[#231712] text-[#FAF6EE]"
                      : "border border-[#1F1510]/15 bg-white text-[#4A372E] hover:border-[#8C5A19]"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid overflow-hidden rounded-3xl border border-[#1F1510]/10 bg-white shadow-lg lg:grid-cols-12">
            <div className="lg:col-span-6">
              <img
                src={selectedBakery.image}
                alt={selectedBakery.name}
                className="h-[300px] w-full object-cover sm:h-[400px]"
              />
            </div>
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8C5A19]">
                  {selectedBakery.tagline}
                </span>
                <h3 className="mt-2 font-editorial text-3xl font-bold text-[#1F1510]">
                  {selectedBakery.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#4E3B31] sm:text-base">
                  {selectedBakery.desc}
                </p>
                <div className="mt-5 rounded-xl bg-[#FAF6EE] p-4 text-xs font-semibold text-[#1F1510]">
                  Pairing: <span className="text-[#8C5A19]">{selectedBakery.pairing}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#1F1510]/10 pt-4">
                <span className="text-sm font-extrabold text-[#1F1510]">
                  {selectedBakery.price}
                </span>
                <Link
                  href="/menu"
                  className="rounded-full bg-[#231712] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAF6EE]"
                >
                  Order on Menu →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ALL TIME FAVOURITES (Direct Add-to-Bag Integration) */}
      <section className="py-20 sm:py-26">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8C5A19]">
                All Time Favourites
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#1F1510] sm:text-5xl">
                Dishes Pune Comes Back For
              </h2>
            </div>
            <Link
              href="/menu"
              className="text-sm font-bold text-[#8C5A19] underline underline-offset-4"
            >
              View Complete Menu →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FAVOURITES.map((dish) => (
              <div
                key={dish.id}
                className="flex flex-col justify-between rounded-2xl border border-[#1F1510]/10 bg-white p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C5A19]">
                      {dish.category}
                    </span>
                    {dish.tag && (
                      <span className="rounded-full bg-[#B67B28]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#8C5A19]">
                        {dish.tag}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-2xl font-bold text-[#1F1510]">
                      {dish.name}
                    </h3>
                    <span className="text-base font-extrabold text-[#8C5A19]">
                      ₹{dish.price}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#574338]">
                    {dish.desc}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#1F1510]/10 pt-3.5">
                  <button
                    onClick={() => {
                      addToCart(dish.id);
                      setDrawerOpen(true);
                    }}
                    className="rounded-full bg-[#231712] px-4 py-1.5 text-xs font-bold text-[#FAF6EE] transition hover:bg-[#3B281E]"
                  >
                    + Add to Bag
                  </button>
                  <Link
                    href="/menu"
                    className="text-xs font-bold text-[#8C5A19] hover:underline"
                  >
                    Full Menu →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}