"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useOrder } from "@/context/OrderContext";
import { OUTLETS } from "@/lib/iraniData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/locations", label: "Locations (8)" },
  { href: "/party-orders", label: "Party Orders" },
  { href: "/contact", label: "Contact" },
];

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    selectedOutlet,
    setSelectedOutletByArea,
    cartEntries,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    clearCart,
    drawerOpen,
    setDrawerOpen,
  } = useOrder();

  const buildWhatsAppCheckout = () => {
    const cleanPhone = selectedOutlet.phone.replace(/\D/g, "");
    const lines = cartEntries.map(
      ({ item, qty }) => `• ${qty}x ${item.name} — ₹${item.price * qty}`
    );
    const msg = `Hi Irani Café (${selectedOutlet.area})! I'd like to place a takeaway order:\n\n${lines.join(
      "\n"
    )}\n\nTotal: ₹${subtotal}`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6EE] text-[#1F1510]">
      {/* Top Utility Bar */}
      <div className="border-b border-[#1F1510]/10 bg-[#231712] px-4 py-2 text-xs text-[#EBD9BE]">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-[#F3D078]">100% Original</span>
            <span className="opacity-40">•</span>
            <span>8 Outlets Across Pune • Est. 2016</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#C7B398]">Active Branch:</span>
            <select
              value={selectedOutlet.area}
              onChange={(e) => setSelectedOutletByArea(e.target.value)}
              aria-label="Active Pune Outlet"
              className="rounded border border-white/15 bg-[#160E0B] px-2 py-0.5 text-xs font-semibold text-[#F3D078] focus:outline-none"
            >
              {OUTLETS.map((o) => (
                <option key={o.area} value={o.area}>
                  {o.area}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#1F1510]/10 bg-[#FAF6EE]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B67B28] bg-[#231712] font-editorial text-sm font-bold text-[#F3D078]">
              IC
            </div>
            <div>
              <span className="block font-editorial text-xl font-bold leading-none text-[#1F1510] sm:text-2xl">
                Irani Café
              </span>
              <span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.22em] text-[#8C5A19]">
                Pune • 100% Original
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold transition ${
                    isActive
                      ? "border-b-2 border-[#B67B28] pb-1 text-[#8C5A19]"
                      : "text-[#4E3B31] hover:text-[#1F1510]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Order Bag + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2 rounded-full bg-[#231712] px-4 py-2 text-xs font-bold text-[#FAF6EE] transition hover:bg-[#3B281E] sm:px-5 sm:py-2.5 sm:text-sm"
            >
              <span>Order Bag</span>
              <span className="rounded-full bg-[#D4A24C] px-2 py-0.5 text-[11px] font-extrabold text-[#1A110C]">
                {totalItems}
              </span>
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg border border-[#1F1510]/20 px-3 py-2 text-xs font-bold text-[#1F1510] md:hidden"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="border-t border-[#1F1510]/10 bg-[#F3ECE0] px-4 py-4 md:hidden">
            <nav className="flex flex-col space-y-3">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm font-bold ${
                    pathname === link.href ? "text-[#8C5A19]" : "text-[#231712]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>

      {/* Global Footer */}
      <footer className="border-t border-[#1F1510]/10 bg-[#231712] py-16 text-[#EBD9BE]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-editorial text-2xl font-bold text-white">Irani Café</p>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#E0A952]">
              100% Original
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#C7B398]">
              From breakfast to breaks, your favourite go-to place in Pune since 2016.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E0A952]">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#C7B398]">
              <li><Link href="/" className="hover:text-white">Home & Heritage</Link></li>
              <li><Link href="/menu" className="hover:text-white">Full Menu & Prices</Link></li>
              <li><Link href="/locations" className="hover:text-white">8 Pune Locations</Link></li>
              <li><Link href="/party-orders" className="hover:text-white">Party & Group Orders</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact & Franchise</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E0A952]">
              Popular Outlets
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#C7B398]">
              <li>Baner • Opens 9:00 AM</li>
              <li>Viman Nagar • Opens 6:00 AM</li>
              <li>Kharadi WTC • Opens 3:00 AM</li>
              <li>Chandani Chowk • Open 24 Hours</li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#E0A952]">
              House Rules
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#C7B398]">
              No Reservation • No Bargaining • No Asking Recipe • No One By Two • No Swearing
            </p>
            <Link
              href="/party-orders"
              className="mt-4 inline-block rounded-full border border-[#E0A952]/50 px-4 py-2 text-xs font-bold text-[#F3D078] hover:bg-[#E0A952] hover:text-black"
            >
              Book Group Catering →
            </Link>
          </div>
        </div>
      </footer>

      {/* Slide-Over Order Bag Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-[#FAF6EE] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#1F1510]/15 pb-4">
                <div>
                  <h3 className="font-editorial text-xl font-bold text-[#1F1510]">
                    Your Order Bag
                  </h3>
                  <p className="text-xs font-semibold text-[#8C5A19]">
                    Routing to {selectedOutlet.area} ({selectedOutlet.phone})
                  </p>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-lg border border-[#1F1510]/20 px-3 py-1 text-xs font-bold"
                >
                  Close ✕
                </button>
              </div>

              {cartEntries.length === 0 ? (
                <div className="mt-12 text-center">
                  <p className="text-sm text-[#574338]">
                    Your bag is currently empty.
                  </p>
                  <Link
                    href="/menu"
                    onClick={() => setDrawerOpen(false)}
                    className="mt-4 inline-block rounded-full bg-[#231712] px-5 py-2.5 text-xs font-bold text-[#FAF6EE]"
                  >
                    Browse Full Menu →
                  </Link>
                </div>
              ) : (
                <div className="mt-5 max-h-[58vh] space-y-3 overflow-y-auto pr-1">
                  {cartEntries.map(({ item, qty }) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-xl border border-[#1F1510]/10 bg-white p-3.5"
                    >
                      <div>
                        <p className="font-editorial text-base font-bold text-[#1F1510]">
                          {item.name}
                        </p>
                        <p className="text-xs font-semibold text-[#8C5A19]">
                          ₹{item.price} × {qty} = ₹{item.price * qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-[#231712] px-2.5 py-1 text-[#FAF6EE]">
                        <button onClick={() => removeFromCart(item.id)} className="px-1 text-sm font-bold">
                          −
                        </button>
                        <span className="text-xs font-extrabold">{qty}</span>
                        <button onClick={() => addToCart(item.id)} className="px-1 text-sm font-bold">
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cartEntries.length > 0 && (
              <div className="border-t border-[#1F1510]/15 pt-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#574338]">
                    Subtotal
                  </span>
                  <span className="font-editorial text-2xl font-bold text-[#1F1510]">
                    ₹{subtotal}
                  </span>
                </div>
                <a
                  href={buildWhatsAppCheckout()}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full rounded-xl bg-[#231712] py-3.5 text-center text-sm font-bold text-[#FAF6EE] transition hover:bg-[#3B281E]"
                >
                  Send Order to {selectedOutlet.area} Outlet →
                </a>
                <button
                  onClick={clearCart}
                  className="mt-2.5 w-full text-center text-xs font-semibold text-[#7A6254] hover:text-[#1F1510]"
                >
                  Clear Bag
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}