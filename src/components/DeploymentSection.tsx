import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface DeploymentSectionProps {
  lang: Language;
}

export function DeploymentSection({ lang }: DeploymentSectionProps) {
  const t = TRANSLATIONS[lang].deployment;
  const [openFaqId, setOpenFaqId] = useState<string>(t.faqs[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="deployment"
      className="py-20 lg:py-24 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-[#1D4ED8] tracking-tight">
            {t.sectionKicker}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight text-balance">
            {t.sectionTitle}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {t.sectionSubtitle}
          </p>
        </div>

        {/* 4-Step 14-Day Rollout Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.steps.map((step, index) => (
            <div
              key={step.phase}
              className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#C2410C] tabular-nums">
                    {step.phase}
                  </span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Security Commitments + Interactive FAQ Accordion */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-blue-50 text-[#1D4ED8] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                {t.securityTitle}
              </h3>
            </div>

            <div className="mt-6 divide-y divide-slate-100">
              {t.securityItems.map((item) => (
                <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
            <h3 className="font-display text-lg font-bold text-slate-950">
              {t.faqTitle}
            </h3>

            <div className="mt-4 divide-y divide-slate-200">
              {t.faqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-4 first:pt-2 last:pb-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-950 group-hover:text-[#1D4ED8] transition-colors">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed pr-6">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
