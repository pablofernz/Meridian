import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Meridian",
  description: "Flights website for Spotter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
