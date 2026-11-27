import { motion } from 'motion/react';
import { ArrowDownRight, Download, Loader2 } from 'lucide-react';

interface HeroSectionProps {
  onDownloadCv: () => void;
  isGeneratingPdf: boolean;
}

export function HeroSection({ onDownloadCv, isGeneratingPdf }: HeroSectionProps) {
  const scrollToSamples = () => {
    const el = document.getElementById('visual-stories');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="pt-10 pb-16 sm:pt-14 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#A8633F] mb-4">
            Remote Virtual Assistant | Picture Storytelling &amp; Admin Support
          </p>

          <h1 className="font-serif text-[clamp(2.25rem,4.1vw,3.65rem)] font-semibold leading-[1.1] tracking-tight text-[#1E1B18] [text-wrap:balance] mb-6">
            Sharp AI Picture Posts, Warm Customer Care, and Organized Follow Ups.
          </h1>

          <p className="text-base sm:text-[17px] leading-[1.7] text-[#4E4741] max-w-2xl mb-8">
            I am Nwaekelumma Stephanie Chiagoziem .C. I create visual picture
            stories, answer customer messages with care, and organize pricing
            and vendor trackers so nothing slips through the cracks.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onDownloadCv}
              disabled={isGeneratingPdf}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium rounded-xl bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#C87D55] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
            >
              {isGeneratingPdf ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="w-4 h-4" aria-hidden="true" />
              )}
              <span>Download CV (PDF)</span>
            </button>

            <button
              type="button"
              onClick={scrollToSamples}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium rounded-xl bg-white text-[#1E1B18] border border-[#DED4C6] hover:border-[#C87D55] hover:text-[#A8633F] active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
            >
              <span>See Evoke Gifts Samples</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex"
        >
          <div className="w-full rounded-2xl bg-white border border-[#E8E0D5] p-6 sm:p-8 flex flex-col justify-between shadow-[0_12px_36px_rgba(30,27,24,0.04)]">
            <div>
              <div className="flex items-center justify-between text-xs text-[#6E655E] pb-4 border-b border-[#EFE8DE]">
                <span>Application Dossier</span>
                <span>Evoke Gifts</span>
              </div>

              <div className="pt-5 pb-6 border-b border-[#EFE8DE]">
                <p className="font-serif text-xl font-semibold text-[#1E1B18] mb-2">
                  Built for Fast Mobile Execution &amp; Dependable Brand Support
                </p>
                <p className="text-sm leading-relaxed text-[#5C534C]">
                  Tailored workflow samples covering visual picture content,
                  responsive client replies, and structured vendor pricing sheets.
                </p>
              </div>

              <div className="divide-y divide-[#EFE8DE]">
                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1E1B18]">
                    01. AI Picture Content &amp; Storytelling
                  </p>
                  <p className="text-xs text-[#6E655E] mt-1 leading-relaxed">
                    AI generated picture posts, narrative captions, visual hooks, X threads and posts
                  </p>
                </div>

                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1E1B18]">
                    02. Customer Care &amp; Admin Support
                  </p>
                  <p className="text-xs text-[#6E655E] mt-1 leading-relaxed">
                    Inquiry responses, order status updates, polite follow ups, inbox organization
                  </p>
                </div>

                <div className="py-3.5">
                  <p className="text-sm font-semibold text-[#1E1B18]">
                    03. Numbers &amp; Vendor Coordination
                  </p>
                  <p className="text-xs text-[#6E655E] mt-1 leading-relaxed">
                    Costing and pricing sheets, vendor comparisons, restock reminders
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-[#EFE8DE] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E655E]">
              <span>B.Sc. Computer Science (2026)</span>
              <span aria-hidden="true">|</span>
              <span>Content Writer, DevFest Abuja 2026</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
