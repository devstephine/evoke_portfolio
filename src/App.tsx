import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PictureStoriesSection } from './components/PictureStoriesSection';
import { CustomerCareSection } from './components/CustomerCareSection';
import { VendorTrackerSection } from './components/VendorTrackerSection';
import { Footer } from './components/Footer';
import { generateCvPdf } from './utils/generateCvPdf';

export default function App() {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const handleDownloadCv = useCallback(async () => {
    if (isGeneratingPdf) return;
    setIsGeneratingPdf(true);
    setPdfNotice(null);

    try {
      await generateCvPdf();
      setPdfNotice('CV downloaded: Nwaekelumma_Stephanie_Chiagoziem_C_CV.pdf');
      window.setTimeout(() => setPdfNotice(null), 3500);
    } catch {
      setPdfNotice('Could not generate the PDF right now. Please try again.');
      window.setTimeout(() => setPdfNotice(null), 4000);
    } finally {
      setIsGeneratingPdf(false);
    }
  }, [isGeneratingPdf]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF7F2] text-[#1E1B18] flex flex-col">
        <Navbar onDownloadCv={handleDownloadCv} isGeneratingPdf={isGeneratingPdf} />

        <main className="flex-1">
          <HeroSection onDownloadCv={handleDownloadCv} isGeneratingPdf={isGeneratingPdf} />
          <PictureStoriesSection />
          <CustomerCareSection />
          <VendorTrackerSection />
        </main>

        <Footer onDownloadCv={handleDownloadCv} isGeneratingPdf={isGeneratingPdf} />

        {pdfNotice && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 rounded-xl bg-[#1E1B18] text-[#FAF7F2] px-4 py-3 text-xs sm:text-sm font-medium shadow-[0_12px_30px_rgba(30,27,24,0.2)] border border-[#3B342E]"
          >
            {pdfNotice}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
