interface JsPdfInstance {
  setFont: (fontName: string, fontStyle?: string) => void;
  setFontSize: (size: number) => void;
  setTextColor: (r: number, g?: number, b?: number) => void;
  setDrawColor: (r: number, g?: number, b?: number) => void;
  setLineWidth: (width: number) => void;
  line: (x1: number, y1: number, x2: number, y2: number) => void;
  text: (text: string | string[], x: number, y: number, options?: Record<string, unknown>) => void;
  splitTextToSize: (text: string, maxWidth: number) => string[];
  save: (filename: string) => void;
}

interface JsPdfConstructor {
  new (options?: {
    orientation?: 'portrait' | 'landscape';
    unit?: 'pt' | 'px' | 'mm' | 'cm' | 'in';
    format?: string | number[];
  }): JsPdfInstance;
}

declare global {
  interface Window {
    jspdf?: {
      jsPDF: JsPdfConstructor;
    };
  }
}

const JSPDF_CDN_URL = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';

function loadJsPdfScript(): Promise<JsPdfConstructor> {
  return new Promise((resolve, reject) => {
    if (window.jspdf?.jsPDF) {
      resolve(window.jspdf.jsPDF);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${JSPDF_CDN_URL}"]`);
    if (existing) {
      const checkInterval = window.setInterval(() => {
        if (window.jspdf?.jsPDF) {
          window.clearInterval(checkInterval);
          resolve(window.jspdf.jsPDF);
        }
      }, 50);
      window.setTimeout(() => {
        window.clearInterval(checkInterval);
        if (window.jspdf?.jsPDF) {
          resolve(window.jspdf.jsPDF);
        } else {
          reject(new Error('PDF library failed to initialize.'));
        }
      }, 5000);
      return;
    }

    const script = document.createElement('script');
    script.src = JSPDF_CDN_URL;
    script.async = true;
    script.onload = () => {
      if (window.jspdf?.jsPDF) {
        resolve(window.jspdf.jsPDF);
      } else {
        reject(new Error('PDF library loaded without jsPDF export.'));
      }
    };
    script.onerror = () => reject(new Error('Unable to load jsPDF from CDN.'));
    document.head.appendChild(script);
  });
}

export async function generateCvPdf(): Promise<void> {
  const JsPDF = await loadJsPdfScript();
  const doc = new JsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = 595.28;
  const marginX = 52;
  const contentWidth = pageWidth - marginX * 2;
  let cursorY = 58;

  // Color palette matching the editorial portfolio
  const charcoal: [number, number, number] = [30, 27, 24];
  const mutedText: [number, number, number] = [78, 71, 65];
  const terracotta: [number, number, number] = [168, 92, 54];
  const ruleColor: [number, number, number] = [218, 208, 196];

  // Header
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...charcoal);
  doc.text('NWAEKELUMMA STEPHANIE CHIAGOZIEM .C', marginX, cursorY);
  cursorY += 18;

  doc.setFont('times', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...terracotta);
  doc.text('Visual Storytelling & Operations Virtual Assistant', marginX, cursorY);
  cursorY += 16;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...mutedText);
  doc.text('Abuja, Nigeria | +2348113941267 | nwaekelummas@gmail.com', marginX, cursorY);
  cursorY += 12;

  doc.setDrawColor(...terracotta);
  doc.setLineWidth(1.5);
  doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
  cursorY += 26;

  const drawSectionHeading = (heading: string) => {
    doc.setFont('times', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(...terracotta);
    doc.text(heading, marginX, cursorY);
    cursorY += 6;
    doc.setDrawColor(...ruleColor);
    doc.setLineWidth(0.75);
    doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
    cursorY += 16;
  };

  const drawWrappedParagraph = (text: string, fontSize = 10, lineHeight = 15, indent = 0) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(...charcoal);
    const lines = doc.splitTextToSize(text, contentWidth - indent);
    doc.text(lines, marginX + indent, cursorY);
    cursorY += lines.length * lineHeight;
  };

  // VALUE SNAPSHOT
  drawSectionHeading('VALUE SNAPSHOT');
  drawWrappedParagraph(
    'Creative and detail driven Virtual Assistant focused on AI generated picture posts, visual storytelling, responsive customer care, and structured administrative organization. Built for fast mobile execution, clean follow ups, and dependable day to day brand support.',
    10,
    15
  );
  cursorY += 18;

  // WHAT I BRING TO THE TABLE
  drawSectionHeading('WHAT I BRING TO THE TABLE');

  const bringItems = [
    '- AI Picture Content & Storytelling: AI generated picture posts, narrative captions, visual hooks, X threads and posts, multi platform scheduling',
    '- Customer Care & Admin Support: Inquiry responses, order status updates, polite follow ups, inbox and record organization, document tracking',
    '- Numbers & Vendor Coordination: Costing and pricing sheets, vendor price comparisons, restock reminders, spreadsheet organization',
    '- Tools: AI Image Generators, Canva, X, Instagram, TikTok, WhatsApp Business, Google Sheets, Google Docs, Google Drive',
  ];

  for (const item of bringItems) {
    drawWrappedParagraph(item, 10, 14.5, 4);
    cursorY += 6;
  }
  cursorY += 14;

  // EXPERIENCE
  drawSectionHeading('EXPERIENCE');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...charcoal);
  doc.text('Content Writer | DevFest Abuja 2026 (2026)', marginX, cursorY);
  cursorY += 16;

  const experienceBullets = [
    '- Wrote clear, engaging copy tailored to event audiences and communication goals.',
    '- Met tight publishing deadlines while keeping tone consistent across written deliverables.',
  ];

  for (const bullet of experienceBullets) {
    drawWrappedParagraph(bullet, 10, 14.5, 4);
    cursorY += 4;
  }
  cursorY += 16;

  // EDUCATION
  drawSectionHeading('EDUCATION');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(...charcoal);
  doc.text('B.Sc. in Computer Science | Baze University, Abuja (Graduating 2026)', marginX, cursorY);

  doc.save('Nwaekelumma_Stephanie_Chiagoziem_C_CV.pdf');
}
