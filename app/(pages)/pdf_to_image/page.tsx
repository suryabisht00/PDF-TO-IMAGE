'use client';

import PdfToImage from '../../components/pdf_to_image/pdfToImage';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-100 via-white to-purple-100 p-4 sm:p-8">
      <div className="w-full max-w-2xl bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-10 flex flex-col items-center gap-6 border border-white/40 mt-8 mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 text-center drop-shadow-md mb-2">
          PDF to Image Viewer
        </h1>
        <p className="text-gray-600 text-center max-w-lg mb-4 text-base sm:text-lg">
          Upload a PDF and instantly convert any page to a high-quality image. Fast, private, and free!
        </p>
        <PdfToImage />
      </div>
    </div>
  );
}
