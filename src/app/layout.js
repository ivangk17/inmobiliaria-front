import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/app/componentes/Header";
import Footer from "@/app/componentes/Footer";
import { AuthProvider } from "@/context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Fiore j. Folino propiedades",
  description: "Encuentra las mejores propiedades para comprar o alquilar",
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
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased light bg-gray-100`}>
        <AuthProvider>
          <Header /> 
          {children}
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
//a