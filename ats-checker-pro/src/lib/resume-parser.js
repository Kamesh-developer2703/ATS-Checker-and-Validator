import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';

// Point to the local worker file that we copied to the /public folder for Vite.
pdfjsLib.GlobalWorkerOptions.workerSrc = `/pdf.worker.min.js`;

export const parseResume = async (file) => {
  const fileType = file.type;
  const reader = new FileReader();

  return new Promise((resolve, reject) => {
    reader.onload = async (event) => {
      try {
        let text = '';
        if (fileType === 'application/pdf') {
          const pdf = await pdfjsLib.getDocument({ data: event.target.result }).promise;
          const numPages = pdf.numPages;
          for (let i = 1; i <= numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            text += content.items.map((item) => item.str).join(' ');
          }
        } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
          const result = await mammoth.extractRawText({ arrayBuffer: event.target.result });
          text = result.value;
        } else {
          reject(new Error('Unsupported file type. Please upload a PDF or DOCX.'));
        }
        resolve(text);
      } catch (error) {
        console.error("Error parsing file:", error);
        reject(new Error('Failed to parse the resume file. It might be corrupted or protected.'));
      }
    };

    reader.onerror = (error) => {
      reject(error);
    };

    reader.readAsArrayBuffer(file);
  });
};