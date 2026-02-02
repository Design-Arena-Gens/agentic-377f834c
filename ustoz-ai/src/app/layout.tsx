import type { Metadata } from "next";
import { Montserrat, Geist_Mono } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ustoz.AI — O‘qituvchilar uchun AI yordamchi",
  description:
    "O‘zbekiston milliy darsliklariga moslashtirilgan sun’iy intellekt yordamchisi bilan dars ishlanmalari va testlarni 1 daqiqada tayyorlang.",
  openGraph: {
    title: "Ustoz.AI — O‘qituvchilar uchun AI yordamchi",
    description:
      "O‘zbekiston maktablari uchun lokalizatsiya qilingan Ustoz.AI dars ishlanmalari, test va konspektlarni soniyalarda yaratadi.",
    url: "https://agentic-377f834c.vercel.app",
    siteName: "Ustoz.AI",
    type: "website",
    locale: "uz_UZ",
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
        className={`${montserrat.variable} ${geistMono.variable} bg-slate-950 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
