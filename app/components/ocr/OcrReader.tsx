'use client';

import { useState } from 'react';
import { createWorker } from 'tesseract.js';

const OcrReader = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [ocrResult, setOcrResult] = useState<string>('');
  const [ocrStatus, setOcrStatus] = useState<string>('Idle');

  const handleImageChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedImage(file);
      setOcrResult('');
      setOcrStatus('Starting OCR...');

      const worker = await createWorker('eng');

      setOcrStatus('Processing...');

      const {
        data: { text },
      } = await worker.recognize(URL.createObjectURL(file));

      setOcrResult(text);
      setOcrStatus('OCR Complete');
      await worker.terminate();
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      <p>Status: {ocrStatus}</p>
      {selectedImage && <img src={URL.createObjectURL(selectedImage)} alt="Selected" width={200} />}
      <h3>Extracted Text:</h3>
      <textarea value={ocrResult} readOnly rows={10} cols={50} />
    </div>
  );
};

export default OcrReader;