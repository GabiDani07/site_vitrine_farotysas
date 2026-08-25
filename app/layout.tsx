import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SvgSprite from "./components/SvgSprite";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";
import Loader from "./components/Loader";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Faroty — Construire l\u2019avenir de la solidarit\u00e9 num\u00e9rique en Afrique",
  description:
    "Depuis 2018, Faroty construit un \u00e9cosyst\u00e8me financier au service de la solidarit\u00e9 africaine : crowdfunding, tontines digitales, billetterie et e-commerce.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: '.reveal,.t-item,.staff-item,.team-card{opacity:1!important;transform:none!important} #loader{display:none!important}' }} />
        </noscript>
        <SvgSprite />
        <Loader />
        <Header />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
