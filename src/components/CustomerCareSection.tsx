import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

type TabKey = 'inquiry' | 'followup';

interface CareTab {
  key: TabKey;
  label: string;
  channel: string;
  goal: string;
  message: string;
}

const careTabs: CareTab[] = [
  {
    key: 'inquiry',
    label: 'Inquiry Reply',
    channel: 'WhatsApp Business | Instagram DM',
    goal: 'Clear item details, pricing, and timing',
    message:
      '"Hello! Thank you for reaching out to Evoke Gifts. Here are the current details and options for that item, including pricing and estimated timing. Let me know if you have any questions about what is included."',
  },
  {
    key: 'followup',
    label: 'Polite Follow Up',
    channel: 'WhatsApp Business | Instagram DM',
    goal: 'Warm check in with zero pressure',
    message:
      '"Hello again! Just checking in to see if you had any questions about the details shared earlier. Feel free to reply whenever you are ready."',
  },
];

export function CustomerCareSection() {
  const [activeTab, setActiveTab] = useState<TabKey>('inquiry');
  const [copiedKey, setCopiedKey] = useState<TabKey | null>(null);

  const currentTab = careTabs.find((tab) => tab.key === activeTab) ?? careTabs[0];

  const handleCopyMessage = async () => {
    const cleanMessage = currentTab.message.replace(/^"|"$/g, '');
    try {
      await navigator.clipboard.writeText(cleanMessage);
      setCopiedKey(currentTab.key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section
      id="customer-care"
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-[#EAE2D6]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#A8633F] mb-2">
              Section 02 | Client Communication
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#1E1B18] [text-wrap:balance] mb-4">
              Customer Care &amp; Follow Up Samples
            </h2>
            <p className="text-sm sm:text-base text-[#5C534C] leading-relaxed mb-6">
              Consistent, reassuring replies that keep prospective gift buyers
              informed without sounding scripted or rushed.
            </p>

            <div className="pt-4 border-t border-[#E6DDD1] space-y-2 text-xs text-[#6E655E]">
              <p>
                <span className="font-semibold text-[#1E1B18]">Channels: </span>
                WhatsApp Business, Instagram, X, Email
              </p>
              <p>
                <span className="font-semibold text-[#1E1B18]">Focus: </span>
                Prompt response handling, order status updates, clean inbox tracking
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white border border-[#E8E0D5] p-6 sm:p-8 shadow-[0_8px_30px_rgba(30,27,24,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#EFE8DE]">
                <div
                  role="tablist"
                  aria-label="Customer care message samples"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4EFE7] border border-[#E7DED1]"
                >
                  {careTabs.map((tab) => {
                    const isActive = tab.key === activeTab;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveTab(tab.key)}
                        className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] ${
                          isActive
                            ? 'bg-[#1E1B18] text-[#FAF7F2] shadow-sm'
                            : 'text-[#5C534C] hover:text-[#1E1B18]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-xl border border-[#DED4C6] bg-[#FAF7F2] text-[#1E1B18] hover:border-[#C87D55] hover:text-[#A8633F] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55]"
                >
                  {copiedKey === currentTab.key ? (
                    <>
                      <Check className="w-4 h-4 text-[#3F6B4E]" aria-hidden="true" />
                      <span className="text-[#3F6B4E]">Copied Message</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
              </div>

              <div
                role="tabpanel"
                aria-label={currentTab.label}
                className="pt-6"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6E655E] mb-4">
                  <span>{currentTab.channel}</span>
                  <span aria-hidden="true">|</span>
                  <span>{currentTab.goal}</span>
                </div>

                <blockquote className="rounded-xl bg-[#FAF7F2] border border-[#ECE4DA] p-5 sm:p-6">
                  <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#1E1B18]">
                    {currentTab.message}
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
