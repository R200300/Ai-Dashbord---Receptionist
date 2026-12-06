import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Receptionly — AI Receptionist Dashboard",
  description: "Manage dental clinics, AI voice agents, calls and appointments.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
