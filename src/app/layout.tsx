import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgressFallback } from "@/components/ScrollProgressFallback";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dr. Vivek’s Skin & Hair Clinic – Dermatology & Laser Clinic in LB Nagar",
  description:
    "Medical dermatology, precision lasers and cosmetic treatments in LB Nagar, Hyderabad with Dr. Kallem Vivek Reddy, MBBS, MD (Dermatology).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plusJakarta.variable}`}>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=localStorage.getItem("color-scheme")||"light dark"}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased selection:bg-teal-500/20 selection:text-teal-900 dark:selection:text-teal-200">
        <ScrollProgressFallback />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
