import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "L'Tropico by Haban — Beach Club di Tengah Kota Medan",
  description:
    "Cafe & Lounge berskala besar di Medan dengan konsep beach club tropis di tengah kota. Sajikan live music, pasir putih, dan pengalaman bersantai terbaik.",
  keywords: "L'Tropico, beach club, Medan, cafe, lounge, live music, Haban",
  icons: {
    icon: [
      { url: "/assets/gambar-logo.png", type: "image/png", sizes: "any" },
    ],
    apple: [
      { url: "/assets/gambar-logo.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/assets/gambar-logo.png",
  },
  openGraph: {
    title: "L'Tropico by Haban — Beach Club di Tengah Kota Medan",
    description:
      "Beach club tropis di tengah kota Medan. Live music, suasana pantai, dan menu beragam.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
