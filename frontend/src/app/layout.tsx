import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/lib/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EduOps - Eğitim Dijital Operasyon Platformu",
  description: "İçerik üretimini hızlandıran ve akademik/idari süreçleri otomatikleştiren AI destekli SaaS tabanlı eğitim yönetim ve operasyon sistemi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
