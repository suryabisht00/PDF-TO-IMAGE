import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PDF to Image Converter | Next.js 15",
  description:
    "Convert PDF pages to images (PNG) and download them instantly. Built with Next.js 15 and pdfjs-dist.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 min-h-screen`}
      >
        <header className="w-full bg-white border-b shadow-sm py-4 mb-8">
          <div className="max-w-3xl mx-auto px-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              PDF to Image Converter
            </h1>
            <span className="text-xs text-gray-500">
              pdfjs-dist
            </span>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-4">{children}</main>
        <footer className="w-full mt-12 py-4 border-t text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} PDF to Image Converter. MIT License.
        </footer>
      </body>
    </html>
  );
}
