import type { Metadata } from "next";
import "./globals.css";
import AgeGate from "@/components/AgeGate";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "AMAN TEQUILA | Smooth Like A Criminal",
  description:
    "AMAN TEQUILA — A modern luxury tequila built around culture, nightlife, aesthetics, and elevated social experiences. More Than A Bottle — A Curated Lifestyle Experience.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AgeGate />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
