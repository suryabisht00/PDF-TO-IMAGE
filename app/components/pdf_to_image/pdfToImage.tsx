'use client';

import React, { useState, useEffect, useRef } from 'react';

export default function PdfToImage() {
    const [pdfData, setPdfData] = useState<Uint8Array | null>(null);
    const [pageNum, setPageNum] = useState(1);
    const [numPages, setNumPages] = useState(0);
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [pdfjsLib, setPdfjsLib] = useState<any>(null);
    const [pdfjsReady, setPdfjsReady] = useState(false);

    useEffect(() => {
        let isMounted = true;
        async function loadPdfjs() {
            try {
                const pdf = await import('pdfjs-dist/build/pdf.min.mjs');
                pdf.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
                if (isMounted) {
                    setPdfjsLib(pdf);
                    setPdfjsReady(true);
                }
            } catch (err) {
                setError('Failed to load PDF.js library');
            }
        }
        loadPdfjs();
        return () => { isMounted = false; };
    }, []);

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!pdfjsReady) {
            setError('PDF library not yet loaded. Please wait.');
            return;
        }
        const file = e.target.files?.[0];
        if (!file || file.type !== 'application/pdf') {
            setError('Please select a valid PDF file');
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            if (reader.result) {
                setPdfData(new Uint8Array(reader.result as ArrayBuffer));
                setError(null);
            }
        };
        reader.onerror = () => setError('Failed to read file');
        reader.readAsArrayBuffer(file);
    };

    useEffect(() => {
        if (!pdfData || !pdfjsReady || !pdfjsLib) return;

        async function renderPage() {
            setLoading(true);
            try {
                const loadingTask = pdfjsLib.getDocument({ data: pdfData });
                const pdfDoc = await loadingTask.promise;
                setNumPages(pdfDoc.numPages);

                const page = await pdfDoc.getPage(pageNum);
                const viewport = page.getViewport({ scale: 2 });

                const canvas = canvasRef.current;
                if (!canvas) throw new Error('Canvas not found');
                const context = canvas.getContext('2d');
                if (!context) throw new Error('Canvas context not found');

                canvas.width = viewport.width;
                canvas.height = viewport.height;

                await page.render({ canvasContext: context, viewport }).promise;

                setImageSrc(canvas.toDataURL('image/png'));
            } catch (err) {
                setError(
                    err instanceof Error ? `Error rendering PDF: ${err.message}` : 'Unknown error'
                );
            } finally {
                setLoading(false);
            }
        }
        renderPage();
    }, [pdfData, pageNum, pdfjsReady, pdfjsLib]);

    if (!pdfjsReady) {
        return <div>Loading PDF.js library...</div>;
    }

    const downloadImage = () => {
        if (!imageSrc) return;
        const link = document.createElement('a');
        link.href = imageSrc;
        link.download = `page-${pageNum}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="w-full max-w-lg mx-auto p-4 sm:p-8 bg-white/90 rounded-xl shadow-lg flex flex-col gap-6 items-center border border-gray-200">
            <label className="w-full flex flex-col items-center cursor-pointer">
                <span className="mb-2 text-base sm:text-lg font-medium text-blue-700">Select PDF File</span>
                <input type="file" accept="application/pdf" onChange={onFileChange} disabled={!pdfjsReady} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition" />
            </label>
            {error && <div className="text-red-600 text-center w-full">{error}</div>}

            {numPages > 0 && (
                <div className="flex flex-col sm:flex-row items-center gap-2 w-full justify-center">
                    <label className="text-gray-700 font-medium">Page number</label>
                    <input
                        type="number"
                        min={1}
                        max={numPages}
                        value={pageNum}
                        onChange={(e) => setPageNum(Math.min(Math.max(1, +e.target.value), numPages))}
                        className="border border-gray-300 px-3 py-1 rounded w-20 text-center focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                    <span className="text-gray-500">/ {numPages}</span>
                </div>
            )}

            <canvas ref={canvasRef} style={{ display: 'none' }} />

            {loading && <div className="text-blue-600 font-medium animate-pulse">Rendering page...</div>}

            {imageSrc && !loading && (
                <div className="flex flex-col items-center gap-4 w-full">
                    <h3 className="text-lg font-semibold text-gray-900">Page {pageNum} Preview</h3>
                    <div className="w-full flex justify-center">
                        <img
                            src={imageSrc}
                            alt={`Page ${pageNum}`}
                            className="border rounded-lg shadow max-w-full h-auto object-contain bg-gray-50"
                        />
                    </div>
                    <button
                        onClick={downloadImage}
                        className="mt-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold shadow hover:from-blue-600 hover:to-purple-600 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    >
                        Download Image
                    </button>
                </div>
            )}
        </div>
    );
}
