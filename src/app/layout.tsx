import type { Metadata } from "next";
import { Inter } from "next/font/google"; 
import "./globals.css";
import SplashScreen from "@/components/SplashScreen";

// Configure the Inter font
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codiezz | Digital Excellence, Simplified",
  description:
    "Codiezz is a focused freelance development company offering bespoke website development, mobile app creation, and robust digital strategy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased bg-gray-900`}>
        {/* ✅ SplashScreen now inside <body>, no hydration error */}
        <SplashScreen />
        {children}
      </body>
    </html>
  );
}
