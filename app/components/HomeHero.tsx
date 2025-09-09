import React from "react";

export default function HomeHero() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 overflow-hidden">
      {/* Animated background blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-300 opacity-30 rounded-full filter blur-3xl animate-pulse z-0" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-purple-300 opacity-30 rounded-full filter blur-3xl animate-pulse z-0" />
      <div className="relative z-10 w-full flex flex-col items-center">
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-2xl p-10 max-w-xl w-full flex flex-col items-center gap-6 border border-white/40">
          <div className="flex flex-col items-center gap-2">
            <svg
              width="64"
              height="64"
              fill="none"
              viewBox="0 0 64 64"
              className="mb-2 drop-shadow-lg"
            >
              <rect
                width="64"
                height="64"
                rx="16"
                fill="#3B82F6"
                fillOpacity="0.1"
              />
              <path
                d="M20 16h24a2 2 0 0 1 2 2v28a2 2 0 0 1-2 2H20a2 2 0 0 1-2-2V18a2 2 0 0 1 2-2zm0 0v32m24-32v32M24 24h16M24 32h16M24 40h8"
                stroke="#6366F1"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 text-center drop-shadow-md">
              PDF to Image Converter
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 text-center max-w-md mt-2">
              Easily convert any PDF page to a high-quality image. Fast, private, and free to use—no sign-up required!
            </p>
          </div>
          <a
            href="/pdf_to_image"
            className="mt-4 inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:scale-105 hover:from-blue-600 hover:to-purple-600 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            Get Started
          </a>
        </div>
        <footer className="mt-16 text-gray-400 text-sm text-center">
          Made with{' '}
          <span className="text-pink-500" role="img" aria-label="heart">
            ♥
          </span>{' '}
          for PDF lovers
        </footer>
      </div>
    </div>
  );
}
