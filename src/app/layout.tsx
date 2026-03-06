import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Shree Vinayak Technologies | Leading IT Solutions",
  description:
    "Delivering exceptional IT services for government and private sectors with state-of-the-art technology solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#07070b] text-zinc-200 min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1 relative z-10 w-full pt-[80px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
