# PDF to Image Converter for Next.js 15

A minimal, production-ready solution for converting PDF pages to images (PNG) in a Next.js 15 app using `pdfjs-dist`. This guide and component avoid SSR issues and enable client-side PDF rendering and image download.

---

## Features
- **Client-side PDF to Image Conversion**: Render any PDF page as a PNG image in-browser.
- **Download Rendered Image**: Download the currently rendered page as a PNG file.
- **Next.js 15 Compatible**: Works with the latest Next.js and Webpack setup.
- **No SSR Issues**: Uses dynamic import and worker setup to avoid server-side rendering problems.

---

## Prerequisites
- Next.js 15 (with Webpack)
- `pdfjs-dist` installed (`npm install pdfjs-dist`)

---

## Setup Instructions

### 1. Copy PDF Worker to Public Folder
Copy the worker file from your `node_modules` to the public directory and rename it:

```
cp node_modules/pdfjs-dist/build/pdf.worker.min.mjs public/pdf.worker.min.js
```

### 2. (Optional) Add Type Declaration for Worker (TypeScript)
Create `pdfjs-worker.d.ts` in your project root:

```ts
declare module 'pdfjs-dist/build/pdf.worker.min.mjs' {
  const content: any;
  export default content;
}
```

### 3. Use the Provided Component
Copy the following component into your project (e.g., `components/PdfToImage.tsx`):

```tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';

// Dynamically import pdfjs-dist to avoid SSR issues
let pdfjsLib: any = null;
let workerSet = false;

// Client-side dynamic import and worker setup
if (typeof window !== 'undefined') {
  import('pdfjs-dist/build/pdf.min.mjs').then((pdf) => {
    pdfjsLib = pdf;
    if (!workerSet) {
      pdf.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
      workerSet = true;
    }
  });
}

export default function PdfToImage() {
  const [pdfData, setPdfData] = useState<Uint8Array | null>(null);
  const [pageNum, setPageNum] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const isPdfReady = typeof window !== 'undefined' && pdfjsLib !== null && workerSet;

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isPdfReady) {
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
    if (!pdfData || !isPdfReady) return;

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
  }, [pdfData, pageNum, isPdfReady]);

  const downloadImage = () => {
    if (!imageSrc) return;

    // Create a temporary <a> element
    const link = document.createElement('a');
    link.href = imageSrc; // The base64 image string data URL
    link.download = `page-${pageNum}.png`; // Default filename for download
    document.body.appendChild(link);
    
    // Trigger download
    link.click();

    // Clean up
    document.body.removeChild(link);
  };

  if (!isPdfReady) {
    return <div>Loading PDF.js library...</div>;
  }

  return (
    <div className="max-w-xl mx-auto p-4 space-y-4">
      <input type="file" accept="application/pdf" onChange={onFileChange} />
      {error && <div className="text-red-600">{error}</div>}

      {numPages > 0 && (
        <label>
          Page number (1-{numPages}):
          <input
            type="number"
            min={1}
            max={numPages}
            value={pageNum}
            onChange={(e) => setPageNum(Math.min(Math.max(1, +e.target.value), numPages))}
            className="ml-2 border px-2 rounded w-16"
          />
        </label>
      )}

      <canvas ref={canvasRef} style={{ display: 'none' }} />

      {loading && <div>Rendering page...</div>}

      {imageSrc && !loading && (
        <div className="space-y-2">
          <h3 className="text-lg font-medium text-gray-900">Page {pageNum}</h3>
          <img src={imageSrc} alt={`Page ${pageNum}`} className="border rounded shadow max-w-full h-auto" />
          <button onClick={downloadImage} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Download Image
          </button>
        </div>
      )}
    </div>
  );
}
```

---

## Usage
1. Start your Next.js app: `npm run dev`
2. Open the app in your browser.
3. Upload a PDF file using the file input.
4. Select the page number to render.
5. Click **Download Image** to save the rendered page as a PNG.

---

## How It Works
- **Dynamic Import**: Loads `pdfjs-dist` only on the client to avoid SSR errors.
- **Worker Setup**: Uses a worker from the public folder for PDF parsing.
- **Canvas Rendering**: Renders the selected page to a hidden canvas, then converts it to a PNG data URL.
- **Download**: The download button creates a temporary anchor to trigger the browser's download dialog.

---

## References & Further Reading
- [pdfjs-dist npm](https://www.npmjs.com/package/pdfjs-dist)
- [Next.js PDF Viewer Example](https://www.nutrient.io/blog/how-to-build-a-nextjs-pdf-viewer/)
- [StackOverflow: Next.js + pdfjs-dist](https://stackoverflow.com/questions/78121846/how-to-get-pdfjs-dist-working-with-next-js-14)

---

## Troubleshooting
- **PDF.js not loaded?** Wait a moment after page load; the library loads dynamically.
- **Worker not found?** Ensure `pdf.worker.min.js` is in your `public` folder.
- **SSR errors?** Make sure all pdfjs-dist imports are inside `if (typeof window !== 'undefined')` blocks.

---

## License
MIT