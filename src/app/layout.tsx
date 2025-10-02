import type { Metadata } from "next";
import "./globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Features from "@/components/Features";

config.autoAddCss = false;

export const metadata: Metadata = {
  title: "Image generator website",
  description: "Create your preferred images seamlessly",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="border border-gray-200 md:mx-30 overflow-x-hidden">
        <Navbar />
        <Hero />
        <Features />
        <Footer />
        {children}
      </body>
    </html>
  );
}
