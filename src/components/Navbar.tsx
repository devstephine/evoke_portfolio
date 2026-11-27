import { Download, Loader2 } from 'lucide-react';

interface NavbarProps {
  onDownloadCv: () => void;
  isGeneratingPdf: boolean;
}

const navLinks = [
  { label: 'Visual Stories', href: '#visual-stories' },
  { label: 'Customer Care', href: '#customer-care' },
  { label: 'Vendor Tracker', href: '#vendor-tracker' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onDownloadCv, isGeneratingPdf }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="max-w-6xl mx-auto pointer-events-auto rounded-2xl bg-[#FAF7F2]/85 backdrop-blur-md border border-[#E6DDD1] shadow-[0_8px_30px_rgba(30,27,24,0.05)] px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] rounded"
        >
          Stephanie Chiagoziem .C
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C534C]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 relative hover:text-[#1E1B18] transition-colors duration-150 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C87D55] hover:after:w-full after:transition-all after:duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onDownloadCv}
            disabled={isGeneratingPdf}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-xl bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#C87D55] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
          >
            {isGeneratingPdf ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>Download CV (PDF)</span>
          </button>
        </div>
      </div>
    </header>
  );
}
