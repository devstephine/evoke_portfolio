import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

interface StoryCardData {
  id: string;
  indexLabel: string;
  conceptTag: string;
  title: string;
  visualConcept: string;
  captionSample: string;
}

const storyCards: StoryCardData[] = [
  {
    id: 'unwrap-story',
    indexLabel: 'Frame 01',
    conceptTag: 'AI Picture Concept: Sunlit Editorial Still',
    title: 'The Unwrap That Starts Before the Box Opens',
    visualConcept:
      'AI generated picture of a neatly styled gift box on a sunlit table with ribbon details',
    captionSample:
      '"Good gifts do not start at checkout. They start with the feeling of knowing someone thought of every detail. Tell us who you are celebrating today and let us help you pick a thoughtful match."',
  },
  {
    id: 'four-moods',
    indexLabel: 'Frame 02',
    conceptTag: 'AI Picture Concept: 4-Panel Still Carousel',
    title: 'Four Moods, Four Gift Ideas',
    visualConcept:
      'Four AI generated still frames showing cozy, celebratory, minimal, and statement gift setups',
    captionSample:
      '"Slide through four ways to match the mood without overthinking it. Which frame feels closest to the person on your list?"',
  },
  {
    id: 'quick-check-in',
    indexLabel: 'Frame 03',
    conceptTag: 'AI Picture Concept: Tactile Detail Frame',
    title: 'Quick Check In Post',
    visualConcept: 'Clean AI generated picture of gift tags and wrapping twine',
    captionSample:
      '"Planning a gift this week? Drop a comment or send a message with your budget range and occasion so we can walk you through options smoothly."',
  },
];

function LuxuryVisualPreview({ cardId, conceptTag }: { cardId: string; conceptTag: string }) {
  if (cardId === 'unwrap-story') {
    return (
      <div className="relative h-60 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F4EBE0] via-[#EADAC6] to-[#DFC4A6] border border-[#E5D8C8]">
        {/* Sunlit diagonal beam */}
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-8 w-56 h-72 rotate-12 bg-gradient-to-b from-[#FFFDF9]/70 via-[#FFF9F0]/30 to-transparent pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#1E1B18]/10 to-transparent pointer-events-none"
        />

        {/* Editorial minimalist gift box illustration */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="relative w-36 h-32 rounded-lg bg-gradient-to-b from-[#FCF9F4] to-[#EFE5D7] border border-[#D4C3AE] shadow-[0_18px_32px_rgba(30,27,24,0.12)] flex items-center justify-center">
            {/* Box lid */}
            <div className="absolute -top-3 -inset-x-1.5 h-6 rounded-md bg-[#FAF5EC] border border-[#D4C3AE] shadow-sm" />
            {/* Vertical ribbon */}
            <div className="absolute inset-y-0 w-4 bg-gradient-to-b from-[#D28962] to-[#B86C45] opacity-90" />
            {/* Horizontal ribbon */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3.5 bg-gradient-to-r from-[#C87D55] via-[#D8946E] to-[#B86C45] opacity-90" />
            {/* Ribbon bow knot */}
            <div className="relative z-10 -mt-14 w-9 h-5 flex items-center justify-center">
              <div className="w-4 h-3 rounded-full border-2 border-[#B86C45] bg-[#FAF5EC]/80 -rotate-12 -mr-0.5" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#B86C45] z-10" />
              <div className="w-4 h-3 rounded-full border-2 border-[#B86C45] bg-[#FAF5EC]/80 rotate-12 -ml-0.5" />
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-[#1E1B18]/70 via-[#1E1B18]/35 to-transparent flex items-center justify-between text-[11px] font-medium tracking-wide text-[#FAF7F2]">
          <span>{conceptTag}</span>
          <span>1:1 / 4:5 Post</span>
        </div>
      </div>
    );
  }

  if (cardId === 'four-moods') {
    const moods = [
      { label: '01. Cozy', bg: 'from-[#E9D8C4] to-[#D4B89B]', ink: 'text-[#1E1B18]', dot: 'border-[#8D5A3C]' },
      { label: '02. Celebratory', bg: 'from-[#C87D55] to-[#A65E38]', ink: 'text-[#FAF7F2]', dot: 'border-[#FAF7F2]/70' },
      { label: '03. Minimal', bg: 'from-[#FAF7F2] to-[#ECE4D9]', ink: 'text-[#1E1B18]', dot: 'border-[#1E1B18]/35' },
      { label: '04. Statement', bg: 'from-[#2D2723] to-[#1E1B18]', ink: 'text-[#FAF7F2]', dot: 'border-[#C87D55]' },
    ];

    return (
      <div className="relative h-60 w-full overflow-hidden rounded-xl bg-[#F3ECE2] border border-[#E5D8C8] p-3">
        <div className="grid grid-cols-2 grid-rows-2 gap-2.5 h-[calc(100%-26px)]">
          {moods.map((mood) => (
            <div
              key={mood.label}
              className={`rounded-lg bg-gradient-to-br ${mood.bg} p-3 flex flex-col justify-between border border-[#1E1B18]/8`}
            >
              <div className={`w-6 h-6 rounded-md border ${mood.dot} flex items-center justify-center`}>
                <div className={`w-2 h-2 rounded-xs border ${mood.dot}`} />
              </div>
              <span className={`font-serif text-xs font-medium ${mood.ink}`}>
                {mood.label}
              </span>
            </div>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-between text-[11px] font-medium tracking-wide text-[#5C534C]">
          <span>{conceptTag}</span>
          <span>4 Still Frames</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#F7F2EA] via-[#EFE7DA] to-[#E4D6C4] border border-[#E5D8C8]">
      {/* Subtle linen weave pattern lines */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, rgba(200, 125, 85, 0.16) 0%, transparent 55%)',
        }}
      />

      {/* Twine & gift tag editorial SVG illustration */}
      <div className="absolute inset-0 flex items-center justify-center p-6">
        <div className="relative flex items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 220 120"
            className="w-52 h-32 text-[#8E6F56]"
            fill="none"
          >
            <path
              d="M14 96 C 54 34, 118 22, 166 56"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <path
              d="M14 100 C 58 42, 120 30, 166 56"
              stroke="#B88968"
              strokeWidth="1.2"
            />
          </svg>

          {/* Gift Tag 1 */}
          <div className="absolute left-7 top-6 w-20 h-28 -rotate-6 rounded-md bg-[#FCF9F3] border border-[#D4C5B2] shadow-md p-2.5 flex flex-col justify-between">
            <div className="w-2.5 h-2.5 rounded-full border border-[#C87D55] mx-auto" />
            <div className="space-y-1.5 text-center">
              <div className="h-px w-10 bg-[#D8CBB9] mx-auto" />
              <p className="font-serif text-[10px] text-[#1E1B18] tracking-wide">
                Evoke
              </p>
              <div className="h-px w-8 bg-[#D8CBB9] mx-auto" />
            </div>
          </div>

          {/* Gift Tag 2 */}
          <div className="absolute right-7 bottom-4 w-20 h-24 rotate-6 rounded-md bg-[#DFCBB3] border border-[#C7AE91] shadow-sm p-2.5 flex flex-col justify-between">
            <div className="w-2 h-2 rounded-full border border-[#7A5B43] mx-auto" />
            <p className="font-serif italic text-[10px] text-[#1E1B18] text-center">
              Curated
            </p>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-gradient-to-t from-[#1E1B18]/65 via-[#1E1B18]/30 to-transparent flex items-center justify-between text-[11px] font-medium tracking-wide text-[#FAF7F2]">
        <span>{conceptTag}</span>
        <span>Prompt Post</span>
      </div>
    </div>
  );
}

function TiltStoryCard({ card, index }: { card: StoryCardData; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  const [copied, setCopied] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 9;
    const rotateX = (0.5 - y) * 9;
    setTilt({
      rotateX,
      rotateY,
      glowX: x * 100,
      glowY: y * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50, active: false });
  };

  const handleCopyCaption = async () => {
    const cleanText = card.captionSample.replace(/^"|"$/g, '');
    try {
      await navigator.clipboard.writeText(cleanText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="flex"
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transition: tilt.active
            ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 200ms ease'
            : 'transform 380ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 300ms ease',
          transformStyle: 'preserve-3d',
        }}
        className={`relative w-full rounded-2xl bg-white border border-[#E8E0D5] p-5 sm:p-6 flex flex-col justify-between ${
          tilt.active
            ? 'shadow-[0_22px_48px_rgba(200,125,85,0.16)] border-[#D8BFA9]'
            : 'shadow-[0_6px_24px_rgba(30,27,24,0.04)]'
        }`}
      >
        {/* Soft radial hover glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(200, 125, 85, 0.14), transparent 58%)`,
          }}
        />

        <div className="relative z-10 flex flex-col h-full">
          <div className="flex items-center justify-between text-xs text-[#736961] mb-3">
            <span>{card.indexLabel}</span>
            <span>Evoke Gifts</span>
          </div>

          <LuxuryVisualPreview cardId={card.id} conceptTag={card.conceptTag} />

          <div className="pt-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#1E1B18] leading-snug mb-2.5">
                {card.title}
              </h3>

              <p className="text-xs leading-relaxed text-[#6E655E] mb-4">
                <span className="font-semibold text-[#4E4741]">Visual Concept: </span>
                {card.visualConcept}
              </p>
            </div>

            <div className="pt-4 border-t border-[#EFE8DE]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-[#A8633F]">
                  Caption Sample
                </span>
                <button
                  type="button"
                  onClick={handleCopyCaption}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C534C] hover:text-[#1E1B18] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] rounded px-1.5 py-0.5"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3F6B4E]" aria-hidden="true" />
                      <span className="text-[#3F6B4E]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <p className="text-sm leading-relaxed text-[#332E2A]">
                {card.captionSample}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function PictureStoriesSection() {
  return (
    <section
      id="visual-stories"
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-[#EAE2D6]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-10 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-medium text-[#A8633F] mb-2">
            Section 01 | Visual Content Samples
          </p>
          <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#1E1B18] [text-wrap:balance] mb-3">
            Picture Post &amp; Visual Storytelling Samples (Evoke Gifts)
          </h2>
          <p className="text-sm sm:text-base text-[#5C534C] leading-relaxed">
            Editorial picture post concepts designed for quick mobile execution,
            warm gift storytelling, and clear customer engagement.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {storyCards.map((card, index) => (
            <TiltStoryCard key={card.id} card={card} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
