import type { Metadata } from "next";
import { Crimson_Pro, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["200", "400", "600", "900"],
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  title: "Manase Utilities - Premium Irrigation & Solar Solutions",
  description: "Expert irrigation equipment, solar power solutions, and professional installation services in Zimbabwe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${crimsonPro.variable} ${ibmPlexSans.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  );
}


