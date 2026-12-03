import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "QUENOXA IDENTITY | QuenoXa Global Technologies",
    template: "%s | QUENOXA IDENTITY",
  },
  description:
    "Official digital identity and QR-verified executive portfolio platform for QuenoXa Global Technologies.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#141619]">
        {children}
      </body>
    </html>
  );
}
