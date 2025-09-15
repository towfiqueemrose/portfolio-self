import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Lato } from 'next/font/google';
import ParticleBackground from './../components/ui/ParticleBackground';

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
});

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Portfolio Website",
  description: "Portfolio Website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.style} ${lato.style} my-2 max-w-7xl mx-auto bg-[#0b1125] antialiased relative overflow-x-hidden`}
      >
        {/* Particle Background */}
        <ParticleBackground />
        
        {/* Main Content */}
        <div className="relative z-10">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}