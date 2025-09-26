import * as pdfjsLib from 'pdfjs-dist';
import { toast } from 'sonner';

// Configure o worker do PDF.js
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs';

export interface ProcessedData {
  ne: string;
  nc: string;
  valor: string;
  error?: string;
}

export const processPDF = async (file: File): Promise<ProcessedData> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    
    let fullText = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + ' ';
    }

    // Extrair dados usando expressões regulares
    const neMatch = fullText.match(/NE\s*(\d+)/i);
    const ncMatch = fullText.match(/NC\s*([\d-]+)/i);
    const valorMatch = fullText.match(/R\$?\s*([\d.,]+)/);
    
    return {
      ne: neMatch ? neMatch[1] : 'Não encontrado',
      nc: ncMatch ? ncMatch[1] : 'Não encontrado',
      valor: valorMatch ? valorMatch[1] : 'Não encontrado'
    };
  } catch (error) {
    console.error('Erro ao processar PDF:', error);
    toast.error('Erro ao processar o arquivo PDF');
    return {
      ne: '',
      nc: '',
      valor: '',
      error: 'Falha ao processar o PDF'
    };
  }
};