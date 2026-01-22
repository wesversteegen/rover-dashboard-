import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rover Fleet Management",
  description: "Monitor and manage your Mars rover fleet",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
