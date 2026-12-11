import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/700.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mouad Mennioui — Software Engineer",
  description:
    "Software engineer & systems enthusiast in Morocco (1337 / 42 Network). Building AI infrastructure, Linux kernel tooling, custom databases, and full-stack web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-cavern text-ivory min-h-screen">
        {children}
      </body>
    </html>
  );
}
