import type { Metadata } from "next";
import "./globals.css";

// The public pages are static HTML in /public. This layout only wraps Next.js
// fallbacks such as the 404 page.
export const metadata: Metadata = {
  title: "Hastandart",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
