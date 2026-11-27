import { Download, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onDownloadCv: () => void;
  isGeneratingPdf: boolean;
}

export function Footer({ onDownloadCv, isGeneratingPdf }: FooterProps) {
  return (
    <footer
      id="contact"
      className="py-12 sm:py-16 px-4 sm:px-6 border-t border-[#E6DDD1] bg-[#F5EFE6]"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <p className="text-xs font-medium text-[#A8633F] mb-2">
            Direct Contact
          </p>
          <p className="text-sm sm:text-base font-medium text-[#1E1B18] leading-relaxed">
            <span>Nwaekelumma Stephanie Chiagoziem .C</span>
            <span className="mx-2 text-[#B8A99A]" aria-hidden="true">|</span>
            <span>Abuja, Nigeria</span>
            <span className="mx-2 text-[#B8A99A]" aria-hidden="true">|</span>
            <a
              href="tel:+2348113941267"
              className="hover:text-[#A8633F] transition-colors underline decoration-[#D8CBB9] underline-offset-4"
            >
              +2348113941267
            </a>
            <span className="mx-2 text-[#B8A99A]" aria-hidden="true">|</span>
            <a
              href="mailto:nwaekelummas@gmail.com"
              className="hover:text-[#A8633F] transition-colors underline decoration-[#D8CBB9] underline-offset-4"
            >
              nwaekelummas@gmail.com
            </a>
          </p>
        </div>

        <button
          type="button"
          onClick={onDownloadCv}
          disabled={isGeneratingPdf}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium rounded-xl bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#C87D55] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6]"
        >
          {isGeneratingPdf ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Download className="w-4 h-4" aria-hidden="true" />
          )}
          <span>Download CV (PDF)</span>
        </button>
      </motion.div>
    </footer>
  );
}
