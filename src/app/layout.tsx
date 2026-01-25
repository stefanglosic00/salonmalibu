import type { Metadata } from "next";
import { Playfair_Display, Mulish, Caveat } from "next/font/google"; // Changed Lato to Mulish
import "./globals.css";

// 1. Headings (Serif)
const playfair = Playfair_Display({ 
  subsets: ["latin", "latin-ext"], 
  variable: "--font-playfair",
  display: "swap",
});

// 2. NEW BODY FONT (Sans-Serif) - Replaced Lato with Mulish
const mulish = Mulish({ 
  subsets: ["latin", "latin-ext"], 
  weight: ["300", "400", "600", "700"], // Added weights for versatility
  variable: "--font-mulish",
  display: "swap",
});

// 3. Handwritten Accents
const caveat = Caveat({ 
  subsets: ["latin", "latin-ext"], 
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Malibu Salon Militari | Jurnalul Tău de Frumusețe",
  description: "Salon de înfrumusețare în Militari, Bulevardul Iuliu Maniu. Coafor, manichiură, cosmetică și solar într-o atmosferă prietenoasă.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth" suppressHydrationWarning>
      {/* Update the variable name in the body class below */}
      <body className={`${playfair.variable} ${mulish.variable} ${caveat.variable} font-sans antialiased bg-malibu-cream text-malibu-charcoal selection:bg-malibu-blush selection:text-white`}>
        {/* Promo Bar */}
        <div className="promo-bar">
          <div className="promo-desktop">
            <span>Concept demo • Conținut orientativ • Dezvoltat de sky.ro • <a href="mailto:dan.trifan@sky.ro">dan.trifan@sky.ro</a> • <a href="tel:+40720088880">+4 0720 088 880</a></span>
            <a className="btn btn-promo" href="https://wa.me/40720088880">WhatsApp</a>
          </div>
          <div className="promo-mobile">
            <div className="promo-left">Concept demo</div>
            <div className="promo-center">Dezvoltat de sky.ro</div>
            <div className="promo-right"><a href="tel:+40720088880">+4 0720 088 880</a></div>
          </div>
        </div>
        {children}
        {/* WhatsApp Floating Button */}
        <a href="https://wa.me/40720088880" className="floating-whatsapp fixed bottom-4 right-4 w-14 h-14 bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-700 transition-colors z-50">
          <i className="fab fa-whatsapp text-2xl"></i>
        </a>
      </body>
    </html>
  );
}