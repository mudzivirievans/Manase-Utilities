import type { Metadata } from "next";
import "./globals.css";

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
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}


