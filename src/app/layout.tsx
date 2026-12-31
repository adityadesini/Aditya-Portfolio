import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Aditya Desini | Business Analytics Portfolio",
    template: "%s | Aditya Desini",
  },
  description: "The portfolio of Aditya Desini, a BBA Business Analytics student at Avinash College of Commerce, affiliated with Osmania University, Hyderabad.",
  openGraph: {
    title: "Aditya Desini | Business Analytics Portfolio",
    description: "Projects, interests, and learning across business analytics, finance, and technology.",
    type: "website",
    siteName: "Aditya Desini Portfolio",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
