import type { Metadata } from "next";
import { Cormorant_Garamond, Alex_Brush, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderContext";
import SiteShell from "@/components/SiteShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Irani Café — 100% Original | From Breakfast to Breaks, Pune",
  description:
    "Authentic Irani Chai, wood-fired Bun Maska, Mawa Cake, Berry Pulao, 8 Pune outlets & Party Group Orders.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${alexBrush.variable} ${jakarta.variable}`}
    >
      <body className="bg-[#FAF6EE] font-sans text-[#1F1510] antialiased">
        <OrderProvider>
          <SiteShell>{children}</SiteShell>
        </OrderProvider>
      </body>
    </html>
  );
}