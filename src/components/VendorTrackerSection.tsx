import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpDown, CheckCircle2, Clock } from 'lucide-react';

type StatusFilter = 'All' | 'Confirmed' | 'Pending Follow Up';
type SortMode = 'default' | 'total-desc' | 'total-asc' | 'unit-desc' | 'unit-asc';

interface VendorRow {
  id: string;
  item: string;
  vendor: string;
  unitCost: number;
  packagingExtra: number;
  totalCost: number;
  status: string;
  category: 'Confirmed' | 'Pending Follow Up';
}

const vendorRows: VendorRow[] = [
  {
    id: 'luxury-gift-box',
    item: 'Luxury Gift Box',
    vendor: 'Apex Packaging',
    unitCost: 4500,
    packagingExtra: 1200,
    totalCost: 5700,
    status: 'Confirmed restock date',
    category: 'Confirmed',
  },
  {
    id: 'custom-scented-candle',
    item: 'Custom Scented Candle',
    vendor: 'GlowCraft Studio',
    unitCost: 3800,
    packagingExtra: 800,
    totalCost: 4600,
    status: 'Awaiting price sheet update',
    category: 'Pending Follow Up',
  },
  {
    id: 'ribbons-gift-tags',
    item: 'Ribbons & Gift Tags',
    vendor: 'Prime Craft Supplies',
    unitCost: 1500,
    packagingExtra: 500,
    totalCost: 2000,
    status: 'Follow up due Thursday',
    category: 'Pending Follow Up',
  },
];

const formatNgn = (value: number) => value.toLocaleString('en-US');

export function VendorTrackerSection() {
  const [filter, setFilter] = useState<StatusFilter>('All');
  const [sortMode, setSortMode] = useState<SortMode>('default');

  const visibleRows = useMemo(() => {
    const filtered =
      filter === 'All'
        ? vendorRows
        : vendorRows.filter((row) => row.category === filter);

    const copy = [...filtered];
    if (sortMode === 'total-desc') {
      copy.sort((a, b) => b.totalCost - a.totalCost);
    } else if (sortMode === 'total-asc') {
      copy.sort((a, b) => a.totalCost - b.totalCost);
    } else if (sortMode === 'unit-desc') {
      copy.sort((a, b) => b.unitCost - a.unitCost);
    } else if (sortMode === 'unit-asc') {
      copy.sort((a, b) => a.unitCost - b.unitCost);
    }
    return copy;
  }, [filter, sortMode]);

  const totals = useMemo(() => {
    return visibleRows.reduce(
      (acc, row) => ({
        unitCost: acc.unitCost + row.unitCost,
        packagingExtra: acc.packagingExtra + row.packagingExtra,
        totalCost: acc.totalCost + row.totalCost,
      }),
      { unitCost: 0, packagingExtra: 0, totalCost: 0 }
    );
  }, [visibleRows]);

  const toggleTotalSort = () => {
    setSortMode((prev) => {
      if (prev === 'default') return 'total-desc';
      if (prev === 'total-desc') return 'total-asc';
      return 'default';
    });
  };

  const toggleUnitSort = () => {
    setSortMode((prev) => {
      if (prev === 'unit-desc') return 'unit-asc';
      if (prev === 'unit-asc') return 'default';
      return 'unit-desc';
    });
  };

  const sortLabel =
    sortMode === 'default'
      ? 'Sort: Default'
      : sortMode === 'total-desc'
      ? 'Sort: Total High to Low'
      : sortMode === 'total-asc'
      ? 'Sort: Total Low to High'
      : sortMode === 'unit-desc'
      ? 'Sort: Unit Cost High to Low'
      : 'Sort: Unit Cost Low to High';

  return (
    <section
      id="vendor-tracker"
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-[#EAE2D6]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-medium text-[#A8633F] mb-2">
                Section 03 | Operations &amp; Costing
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-[#1E1B18] [text-wrap:balance] mb-2">
                Numbers &amp; Vendor Tracker Preview
              </h2>
              <p className="text-sm sm:text-base text-[#5C534C] leading-relaxed">
                Clean unit costing, packaging markups, and vendor follow up
                status tracking with live automatic totals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Filter vendor rows by follow up status"
                className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EFE9DF] border border-[#E3D9CB]"
              >
                {(['All', 'Confirmed', 'Pending Follow Up'] as StatusFilter[]).map(
                  (option) => {
                    const isActive = filter === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setFilter(option)}
                        aria-pressed={isActive}
                        className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55] ${
                          isActive
                            ? 'bg-[#1E1B18] text-[#FAF7F2] shadow-sm'
                            : 'text-[#5C534C] hover:text-[#1E1B18]'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  }
                )}
              </div>

              <button
                type="button"
                onClick={toggleTotalSort}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium rounded-xl bg-white border border-[#DED4C6] text-[#1E1B18] hover:border-[#C87D55] hover:text-[#A8633F] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C87D55]"
              >
                <ArrowUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{sortLabel}</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E8E0D5] shadow-[0_8px_30px_rgba(30,27,24,0.04)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[740px]">
                <thead>
                  <tr className="border-b border-[#EAE2D6] bg-[#FAF7F2] text-xs font-semibold text-[#5C534C]">
                    <th scope="col" className="py-4 px-5">
                      Item / Gift Piece
                    </th>
                    <th scope="col" className="py-4 px-5">
                      Vendor Name
                    </th>
                    <th scope="col" className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={toggleUnitSort}
                        className="inline-flex items-center justify-end gap-1.5 hover:text-[#1E1B18] cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        <span>Unit Cost (NGN)</span>
                        <ArrowUpDown className="w-3 h-3 opacity-60" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-4 px-5 text-right">
                      Packaging / Extra (NGN)
                    </th>
                    <th scope="col" className="py-4 px-5 text-right">
                      <button
                        type="button"
                        onClick={toggleTotalSort}
                        className="inline-flex items-center justify-end gap-1.5 hover:text-[#1E1B18] cursor-pointer focus:outline-none focus-visible:underline"
                      >
                        <span>Total Cost (NGN)</span>
                        <ArrowUpDown className="w-3 h-3 opacity-60" aria-hidden="true" />
                      </button>
                    </th>
                    <th scope="col" className="py-4 px-5">
                      Follow Up Status
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#F0E9DF] text-sm">
                  {visibleRows.map((row) => (
                    <tr
                      key={row.id}
                      className="hover:bg-[#FAF7F2]/60 transition-colors"
                    >
                      <td className="py-4 px-5 font-medium text-[#1E1B18]">
                        {row.item}
                      </td>
                      <td className="py-4 px-5 text-[#4E4741]">{row.vendor}</td>
                      <td className="py-4 px-5 text-right tabular-nums text-[#1E1B18]">
                        {formatNgn(row.unitCost)}
                      </td>
                      <td className="py-4 px-5 text-right tabular-nums text-[#4E4741]">
                        {formatNgn(row.packagingExtra)}
                      </td>
                      <td className="py-4 px-5 text-right tabular-nums font-semibold text-[#1E1B18]">
                        {formatNgn(row.totalCost)}
                      </td>
                      <td className="py-4 px-5">
                        <span
                          className={`inline-flex items-center gap-2 text-xs font-medium ${
                            row.category === 'Confirmed'
                              ? 'text-[#355E43]'
                              : 'text-[#9B5733]'
                          }`}
                        >
                          {row.category === 'Confirmed' ? (
                            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                          ) : (
                            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                          )}
                          <span>{row.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="border-t border-[#DED4C6] bg-[#FAF7F2] text-sm font-semibold text-[#1E1B18]">
                    <td className="py-4 px-5" colSpan={2}>
                      Automatic Total ({visibleRows.length}{' '}
                      {visibleRows.length === 1 ? 'item' : 'items'})
                    </td>
                    <td className="py-4 px-5 text-right tabular-nums">
                      {formatNgn(totals.unitCost)}
                    </td>
                    <td className="py-4 px-5 text-right tabular-nums">
                      {formatNgn(totals.packagingExtra)}
                    </td>
                    <td className="py-4 px-5 text-right tabular-nums text-[#A8633F]">
                      {formatNgn(totals.totalCost)}
                    </td>
                    <td className="py-4 px-5 text-xs font-medium text-[#6E655E]">
                      Filter: {filter}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
