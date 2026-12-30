import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Libre_Baskerville,
} from "next/font/google";

import AppProviders from "@/providers/AppProviders";

import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const serif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Arjun Mehra | Personalised Healthcare",
    template: "%s | Dr. Arjun Mehra",
  },

  description:
    "Explore healthcare services, consultation appointments and healthcare essentials.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${serif.variable} antialiased`}
      >
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}