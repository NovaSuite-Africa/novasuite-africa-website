import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Layers } from 'lucide-react';
import { getCapabilityPillars, getImpactCases } from '../data/products';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface FeaturesSectionProps {
  lang: Language;
}

const PILLAR_IMAGE_SRCS: Record<string, string> = {
  'offline-sync': '/src/assets/images/feature_logistics_fleet_1796823626511.jpg',
  'payments-compliance': '/src/assets/images/feature_retail_pharmacy_1796823626447.jpg',
  'multi-site-control': '/src/assets/images/feature_energy_industrial_1796823628855.jpg',
};

export function FeaturesSection({ lang }: FeaturesSectionProps) {
  const prefersReduced = useReducedMotion();
  const pillars = getCapabilityPillars(lang);
  const impactCases = getImpactCases(lang);
  const tCap = TRANSLATIONS[lang].capabilities;
  const tImp = TRANSLATIONS[lang].impact;

  const [activePillarId, setActivePillarId] = useState(pillars[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activePillar =
    pillars.find((pillar) => pillar.id === activePillarId) ?? pillars[0];
  const activeImageSrc = PILLAR_IMAGE_SRCS[activePillar.id];

  return (
    <>
      {/* Capabilities Bento Section */}
      <section
        id="capabilities"
        className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#C2410C] tracking-tight">
              {tCap.sectionKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight text-balance">
              {tCap.sectionTitle}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Numbered Pillar Selector */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              {pillars.map((pillar) => {
                const isSelected = pillar.id === activePillar.id;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`w-full text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                      isSelected
                        ? 'bg-white border-blue-700 shadow-sm'
                        : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums ${
                          isSelected ? 'text-[#1D4ED8]' : 'text-slate-500'
                        }`}
                      >
                        {pillar.number}.
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#C2410C] tabular-nums">
                        {pillar.metricValue}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-slate-950">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Architecture Preview Card */}
            <motion.div
              key={`${lang}-${activePillar.id}`}
              initial={prefersReduced ? false : { opacity: 0.75, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div className="relative h-60 sm:h-72 bg-slate-900 overflow-hidden">
                {!failedImages[activePillar.id] ? (
                  <img
                    src={activeImageSrc}
                    alt={activePillar.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [activePillar.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0B192C] to-[#1E3A8A] text-white">
                    <Layers className="w-10 h-10 text-orange-400 mb-2" aria-hidden="true" />
                    <p className="font-display font-semibold">{activePillar.title}</p>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/65 to-transparent pt-10 p-5">
                  <p className="text-xs font-medium text-orange-300">
                    {activePillar.metricLabel} · {activePillar.metricValue}
                  </p>
                  <p className="text-sm font-medium text-white mt-0.5">
                    {activePillar.imageCaption}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {activePillar.number}. {activePillar.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {activePillar.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="w-5 h-5 rounded-md bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
                  <span>{tCap.securityFootnote}</span>
                  <span className="font-mono font-semibold text-slate-800 tabular-nums">
                    {tCap.slaPrefix} {activePillar.metricValue}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Proof of Impact Section */}
      <section id="impact" className="py-20 lg:py-24 bg-[#0B192C] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-orange-400 tracking-tight">
              {tImp.sectionKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
              {tImp.sectionTitle}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {impactCases.map((item) => (
              <article
                key={item.id}
                className="p-6 sm:p-7 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span className="text-orange-300 font-medium">{item.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.region}</span>
                  </div>

                  <p className="mt-4 font-mono text-2xl font-semibold text-white tabular-nums tracking-tight">
                    {item.metric}
                  </p>

                  <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-800">
                  <p className="text-sm font-semibold text-white">{item.authorName}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {item.authorRole} · {item.organization}
                  </p>
                  <p className="text-xs text-blue-300 mt-1 font-medium">
                    {tImp.platformPrefix} {item.productUsed}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
