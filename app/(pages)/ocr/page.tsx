import OcrReader from '../../components/ocr/OcrReader';

export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>OCR with Tesseract.js in Next.js</h1>
      <OcrReader />
    </main>
  );
}
