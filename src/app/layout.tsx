import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const sans = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "https://siktobiswas.netlify.app"),
  title: "Sawhardo Biswas Sikto | IT & Software Support Engineer",
  description: "IT and software support engineer in Dhaka, Bangladesh. Explore my experience at Vobon, software projects, networking skills and research.",
  twitter: { card: "summary_large_image" },
};

// Read the saved preference before first paint, including on static hosting.
const applyTheme = `try {
  if (localStorage.getItem("theme") === "light") document.documentElement.dataset.theme = "light";
} catch {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body id="home">
        <a className="skip" href="#main">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
