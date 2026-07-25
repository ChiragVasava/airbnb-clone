import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const airbnbCereal = localFont({
  src: "../../public/fonts/AirbnbCerealVF.woff2",
  variable: "--font-airbnb-cereal",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Airbnb Clone",
  description: "Production-quality Airbnb clone built with Next.js 15, React 19, and Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={airbnbCereal.variable}>
      <body className={`${airbnbCereal.className} antialiased bg-white text-black`}>
        {children}
      </body>
    </html>
  );
}
