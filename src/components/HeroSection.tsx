import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Building2, Languages } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onScheduleConsultation: () => void;
}

export function HeroSection({
  lang,
  onChangeLang,
  onScheduleConsultation,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[lang].hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white border-b border-slate-200/80"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.03)_1px,transparent_1px)] bg-[size:64px_64px]"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 sm:pt-10 sm:pb-12 lg:pt-14 lg:pb-16">
        {/* Top Utility Strip: Regional presence + Bilingual Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-6 lg:mb-10 border-b border-slate-200/70">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-slate-600">
            <span className="text-[#1D4ED8] font-semibold">{t.kickerBrand}</span>
            <span aria-hidden="true">·</span>
            <span>{t.kickerLocation}</span>
          </div>

          <div className="flex items-center gap-2">
            <Languages className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center p-0.5 bg-slate-100 border border-slate-200/80 rounded-lg"
            >
              <button
                type="button"
                aria-pressed={lang === 'fr'}
                onClick={() => onChangeLang('fr')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  lang === 'fr'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${
                  lang === 'en'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <h1 className="font-display font-bold text-slate-950 tracking-tight text-balance text-[clamp(2.25rem,4vw,3.45rem)] leading-[1.08]">
              {t.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onScheduleConsultation}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#products"
                className="inline-flex items-center justify-center px-5 py-3 text-sm sm:text-base font-semibold text-slate-800 hover:text-blue-700 bg-white border border-slate-300 hover:border-blue-600/50 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                {t.secondaryCta}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:min-h-[420px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_novasuite_enterprise_1796823626439.jpg"
                  alt={t.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0B192C] via-[#1E3A8A] to-[#0F172A] text-white text-center">
                  <Building2 className="w-12 h-12 text-orange-400 mb-3" aria-hidden="true" />
                  <p className="font-display font-semibold text-lg">NovaSuite Africa</p>
                  <p className="text-sm text-slate-300 mt-1">{t.overlayTitle}</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B192C]/95 via-[#0B192C]/75 to-transparent pt-12 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 text-white">
                  <div>
                    <p className="text-xs font-medium text-orange-300">
                      {t.overlayKicker}
                    </p>
                    <p className="text-sm sm:text-base font-display font-semibold mt-0.5">
                      {t.overlayTitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column quantitative operational strip below split */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {t.metrics.map((metric, idx) => (
            <div key={metric.label} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-950 tabular-nums tracking-tight">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{metric.label}</p>
            </div>
          ))}
        </div>

        {/* Quiet Enterprise Client Footprint Strip */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-500 shrink-0">{t.trustedLabel}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-display font-semibold text-slate-700">
            {t.trustedEntities.map((entity) => (
              <span key={entity} className="whitespace-nowrap">
                {entity}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
