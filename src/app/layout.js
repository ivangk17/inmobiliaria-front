import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/app/componentes/Header";
import Footer from "@/app/componentes/Footer";
import { AuthProvider } from "@/context/AuthContext";

const displayFont = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Fiore j. Folino Propiedades | Inmobiliaria San Fernando",
  description: "Inmobiliaria especializada en venta y alquiler de propiedades en San Fernando, Buenos Aires. Más de 50 años de experiencia.",
  keywords: "inmobiliaria, propiedades, venta, alquiler, San Fernando, Buenos Aires, casas, departamentos",
  authors: [{ name: "Fiore j. Folino Propiedades" }],
  creator: "Fiore j. Folino Propiedades",
  publisher: "Fiore j. Folino Propiedades",
  openGraph: {
    title: "Fiore j. Folino Propiedades | Inmobiliaria San Fernando",
    description: "Encuentra las mejores propiedades para comprar o alquilar en San Fernando, Buenos Aires",
    url: "https://www.fiorejfolinopropiedades.ar",
    siteName: "Fiore j. Folino Propiedades",
    locale: "es_AR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="canonical" href="https://www.fiorejfolinopropiedades.ar" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1a2e44" />
      </head>
      <body className={`${displayFont.variable} ${bodyFont.variable} antialiased`}>
        <AuthProvider>
          <Header />
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
