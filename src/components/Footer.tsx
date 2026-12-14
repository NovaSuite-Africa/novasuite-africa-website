import { PRODUCTS } from '../data/products';
import { TRANSLATIONS, type Language } from '../i18n/translations';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onSelectProductForDemo: (productId: string) => void;
}

export function Footer({ lang, onChangeLang, onSelectProductForDemo }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3 text-lg font-display font-bold text-white tracking-tight"
            >
              <span className="inline-flex items-center justify-center bg-white rounded-lg p-1 shrink-0">
                <img
                  src="/assets/aistudio/NovaSuite_Africa_a2ff6145.png"
                  alt="NovaSuite Africa"
                  className="h-9 w-9 object-contain"
                />
              </span>
              <span>NovaSuite Africa</span>
            </a>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.tagline}
            </p>
            <p className="mt-5 text-xs text-slate-400">{t.regions}</p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-display font-semibold text-white">
              {t.platformsTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => onSelectProductForDemo(product.id)}
                    className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {product.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-display font-semibold text-white">
              {t.navigationTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#products" className="text-slate-400 hover:text-white transition-colors">
                  {t.navLinks.allProducts}
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.navLinks.architecture}
                </a>
              </li>
              <li>
                <a href="#impact" className="text-slate-400 hover:text-white transition-colors">
                  {t.navLinks.impact}
                </a>
              </li>
              <li>
                <a
                  href="#deployment"
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {t.navLinks.deployment}
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-400 hover:text-white transition-colors">
                  {t.navLinks.requestDemo}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.copyright}</p>

          <div className="flex flex-wrap items-center gap-4">
            <div
              role="group"
              aria-label={t.languageLabel}
              className="inline-flex items-center gap-1 p-0.5 bg-slate-900 border border-slate-800 rounded-lg"
            >
              <button
                type="button"
                aria-pressed={lang === 'fr'}
                onClick={() => onChangeLang('fr')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'fr' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Français
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => onChangeLang('en')}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
            </div>
            <a
              href="mailto:novasuite.africa@gmail.com"
              className="hover:text-white transition-colors"
            >
              novasuite.africa@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
