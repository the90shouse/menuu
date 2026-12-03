import React from 'react';
import { LayoutGrid, Sparkles } from 'lucide-react';

const COLUMN_GROUPS = [
  ['pizza', 'noodles-maggie', 'french-fries', 'pasta'],
  ['burgers', 'sandwiches', 'garlic-bread', 'momos'],
  ['shakes', 'tea-cold-coffee', 'mocktails'],
];

export default function FullMenuPosterView({ venue, categories }) {
  const categoryMap = Object.fromEntries(categories.map((c) => [c.id, c]));
  const columns = COLUMN_GROUPS.map((ids) =>
    ids.map((id) => categoryMap[id]).filter(Boolean)
  );

  // Include any extra categories added later to menuData.json automatically
  const assignedIds = new Set(COLUMN_GROUPS.flat());
  const extraCategories = categories.filter((c) => !assignedIds.has(c.id));
  if (extraCategories.length > 0) {
    extraCategories.forEach((cat, idx) => {
      columns[idx % 3].push(cat);
    });
  }

  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] pb-10">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        {/* Top-right attribution */}
        <div className="mb-3 flex justify-end">
          <span className="text-xs font-semibold tracking-wide text-[var(--text-muted)]">
            By Vectora
          </span>
        </div>

        {/* Single-Page Full Menu Sheet */}
        <div className="rounded-3xl border-[6px] border-[#1d2430] bg-[#f4e6cc] p-4 text-[#1f1b16] shadow-2xl sm:p-6">
          <div className="rounded-2xl border-2 border-[#b83b28] p-4 sm:p-6">
            {/* Header Crest */}
            <div className="mb-5 rounded-2xl border border-[#e8a838]/50 bg-[#18202c] px-4 py-4 text-center text-[#faf2e1] shadow-md">
              <div className="flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.25em] text-[#e8a838]">
                <span>★</span>
                <span>100% PURE VEG</span>
                <span>★</span>
              </div>
              <h1
                className="mt-1 text-3xl font-black tracking-tight sm:text-5xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {venue.name}
              </h1>
              <p className="mt-1 text-xs font-extrabold tracking-[0.22em] text-[#e8a838] sm:text-sm">
                ★ {venue.subtitle} • {venue.tagline} ★
              </p>
            </div>

            {/* Compact 3-Column Complete Menu Grid */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-start">
              {columns.map((colCategories, colIdx) => (
                <div key={colIdx} className="space-y-4">
                  {colCategories.map((cat) => (
                    <section
                      key={cat.id}
                      className="overflow-hidden rounded-xl border border-[#1d2430]/20 bg-[#fbf4e4]"
                    >
                      <div className="flex items-center justify-between bg-[#18202c] px-3.5 py-2 text-[#e8a838]">
                        <h2
                          className="flex items-center gap-2 text-sm font-black tracking-wider"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          <span aria-hidden="true">{cat.icon}</span>
                          <span>{cat.name}</span>
                        </h2>
                        <span className="text-[10px] font-bold text-[#f5e6c8]/70">
                          {cat.items.length}
                        </span>
                      </div>

                      <ul className="divide-y divide-[#1d2430]/10 px-3.5 py-1">
                        {cat.items.map((item, idx) => (
                          <li
                            key={item.id}
                            className="flex items-baseline justify-between gap-2 py-2 text-sm"
                          >
                            <div className="flex min-w-0 items-baseline gap-1.5">
                              <span className="text-xs font-bold text-[#766856]">
                                {item.menuNumber ?? idx + 1}.
                              </span>
                              <span className="font-semibold leading-snug">
                                {item.name}
                              </span>
                            </div>
                            <span
                              className="shrink-0 font-black text-[#b83b28]"
                              style={{ fontFamily: 'var(--font-display)' }}
                            >
                              {venue.currency}
                              {item.price}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}

                  {colIdx === 2 && (
                    <div className="flex flex-col items-center justify-center rounded-xl border border-[#e8a838]/40 bg-[#18202c] px-4 py-6 text-center text-[#faf2e1]">
                      <Sparkles className="mb-1.5 h-5 w-5 text-[#e8a838]" />
                      <p
                        className="text-3xl font-bold text-[#e8a838]"
                        style={{ fontFamily: 'var(--font-script)' }}
                      >
                        {venue.quote}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-[#cbbfa8]">
                        <LayoutGrid className="h-3.5 w-3.5 text-[#e8a838]" />
                        All {totalItems} Items • Single Sheet
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer Ribbon */}
            <div className="mt-5 rounded-xl bg-[#18202c] px-4 py-3 text-center">
              <p
                className="text-xs font-black tracking-[0.24em] text-[#e8a838] sm:text-sm"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                ★ {venue.footerNote} ★
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
