import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Raise Eagle Interiors – Modular Kitchens & Wardrobes in Chennai",
  description:
    "Chennai's trusted modular kitchen and wardrobe specialists. 500+ homes transformed, 10-year warranty, delivered in 45 days. Book your free consultation today.",
  keywords: "modular kitchen Chennai, wardrobe design Chennai, interior design Chennai, modular furniture",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
