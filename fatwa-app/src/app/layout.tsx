import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

const tajawal = Tajawal({
  variable: "--font-app-sans",
  subsets: ["arabic"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "منبر الفتاوى",
  description:
    "منصة عربية شاملة للفتاوى الإسلامية مع إمكانية البحث وحفظ المفضلة وإرسال الأسئلة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.variable} bg-gradient antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
