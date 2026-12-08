import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TemuKampus – Lost & Found Kampus",
  description: "Platform informasi barang hilang dan temuan di lingkungan kampus.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
