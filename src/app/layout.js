import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/app/componentes/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Inmobiliaria XYZ",
  description: "Encuentra las mejores propiedades para comprar o alquilar.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Header /> 
        {children}
      </body>
    </html>
  );
}
