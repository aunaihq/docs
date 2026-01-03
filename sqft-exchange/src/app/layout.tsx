import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SQFT Exchange | Invest in Real Estate from $100",
  description: "Own shares in premium rental properties worldwide. Start building your real estate portfolio with as little as $100. Earn passive rental income and capital appreciation.",
  keywords: "real estate investment, fractional ownership, rental income, property investment, passive income",
  openGraph: {
    title: "SQFT Exchange | Invest in Real Estate from $100",
    description: "Own shares in premium rental properties worldwide. Start building your real estate portfolio with as little as $100.",
    type: "website",
    url: "https://sqft.exchange",
  },
  twitter: {
    card: "summary_large_image",
    title: "SQFT Exchange | Invest in Real Estate from $100",
    description: "Own shares in premium rental properties worldwide. Start building your real estate portfolio with as little as $100.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
