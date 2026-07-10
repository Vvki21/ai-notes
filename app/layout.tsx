import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "moomoo Brand Guidelines",
  description: "moomoo brand identity and design system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
