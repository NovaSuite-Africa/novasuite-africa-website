import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Search, X } from 'lucide-react';
import {
  getProducts,
  getSectorFilters,
  type ProductItem,
  type ProductSector,
} from '../data/products';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import { filterProducts } from '../utils/catalog';
import { ProductIcon } from './ProductIcon';

interface ProductsSectionProps {
  lang: Language;
  onSelectProductForDemo: (productId: string) => void;
}

export function ProductsSection({ lang, onSelectProductForDemo }: ProductsSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeSector, setActiveSector] = useState<'all' | ProductSector>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedProductId, setInspectedProductId] = useState<string | null>(null);
  const [modalImgError, setModalImgError] = useState(false);

  const t = TRANSLATIONS[lang].products;
  const products = useMemo(() => getProducts(lang), [lang]);
  const sectorFilters = useMemo(() => getSectorFilters(lang), [lang]);

  const filteredProducts = useMemo(
    () => filterProducts(products, activeSector, searchQuery),
    [products, activeSector, searchQuery],
  );

  const inspectedProduct: ProductItem | null = useMemo(
    () =>
      inspectedProductId
        ? products.find((p) => p.id === inspectedProductId) ?? null
        : null,
    [inspectedProductId, products],
  );

  useEffect(() => {
    setModalImgError(false);
  }, [inspectedProductId]);

  useEffect(() => {
    if (!inspectedProductId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setInspectedProductId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedProductId]);

  const handleResetFilters = () => {
    setActiveSector('all');
    setSearchQuery('');
  };

  return (
    <section id="products" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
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

        {/* Filter Bar & Search */}
        <div className="mt-10 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4 pb-6 border-b border-slate-200">
          <div
            role="group"
            aria-label="Filter platforms by industry sector"
            className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-100 rounded-xl w-fit max-w-full"
          >
            {sectorFilters.map((filter) => {
              const isActive = activeSector === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveSector(filter.id)}
                  className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative w-full sm:w-68">
              <label htmlFor="product-search" className="sr-only">
                {t.searchLabel}
              </label>
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg placeholder:text-slate-400 focus:bg-white focus:border-blue-700 focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label={t.clearSearch}
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <p
              data-testid="products-count"
              className="text-xs sm:text-sm text-slate-500 font-mono tabular-nums whitespace-nowrap shrink-0"
            >
              {t.showingCount(filteredProducts.length, products.length)}
            </p>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-10 py-16 px-6 text-center border border-slate-200 rounded-2xl bg-slate-50">
            <p className="font-display text-lg font-semibold text-slate-900">
              {t.emptyTitle}
            </p>
            <p className="mt-1 text-sm text-slate-600">{t.emptySubtitle}</p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E3A8A] rounded-lg transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div
            data-testid="products-grid"
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProducts.map((product, index) => {
              const isBlue = product.accentTone === 'blue';
              return (
                <motion.article
                  key={product.id}
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: prefersReduced ? 0 : Math.min(index * 0.03, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex flex-col justify-between p-6 bg-white border border-slate-200 rounded-xl hover:border-blue-600/50 hover:shadow-sm transition-all duration-150"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                          isBlue
                            ? 'bg-blue-50 text-[#1D4ED8]'
                            : 'bg-orange-50 text-[#C2410C]'
                        }`}
                      >
                        <ProductIcon name={product.iconName} className="w-5 h-5" />
                      </div>

                      <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums text-right">
                        {product.outcomeMetric}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-slate-500 truncate">
                      <span className={`${isBlue ? 'text-[#1D4ED8]' : 'text-[#C2410C]'} shrink-0`}>
                        {product.sectorLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{product.deploymentScope}</span>
                    </div>

                    <h3 className="mt-1.5 font-display text-xl font-bold text-slate-950 tracking-tight">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {product.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <button
                      type="button"
                      onClick={() => setInspectedProductId(product.id)}
                      className="inline-flex items-center gap-1.5 py-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#1E3A8A] transition-colors text-left max-w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 rounded"
                    >
                      <span>
                        {t.inspectPrefix} {product.name}
                      </span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectProductForDemo(product.id)}
                      className="py-1.5 px-2 -mx-2 text-xs font-semibold text-slate-700 hover:text-[#C2410C] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C] rounded"
                    >
                      {t.bookDemo}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Product Detail Modal */}
      {inspectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
          onClick={() => setInspectedProductId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="px-6 py-5 border-b border-slate-200 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="text-[#1D4ED8] font-semibold">
                    {inspectedProduct.sectorLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{inspectedProduct.deploymentScope}</span>
                </div>
                <h3
                  id="modal-product-title"
                  className="mt-1 font-display text-2xl font-bold text-slate-950"
                >
                  {inspectedProduct.name}
                </h3>
              </div>

              <button
                type="button"
                aria-label={t.modal.closeAria}
                onClick={() => setInspectedProductId(null)}
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {inspectedProduct.imageSrc && !modalImgError && (
                <div className="rounded-xl overflow-hidden border border-slate-200 aspect-video bg-slate-100">
                  <img
                    src={inspectedProduct.imageSrc}
                    alt={inspectedProduct.imageAlt || inspectedProduct.name}
                    referrerPolicy="no-referrer"
                    onError={() => setModalImgError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div>
                <p className="text-base font-medium text-slate-900">
                  {inspectedProduct.tagline}
                </p>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {inspectedProduct.summary}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-600">
                  {t.modal.outcomeLabel}
                </span>
                <div className="sm:text-right">
                  <p className="font-mono text-lg font-semibold text-[#C2410C] tabular-nums">
                    {inspectedProduct.outcomeMetric}
                  </p>
                  <p className="text-xs text-slate-500">{inspectedProduct.outcomeContext}</p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-display font-semibold text-slate-950">
                  {t.modal.modulesTitle}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {inspectedProduct.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setInspectedProductId(null)}
                className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-950 bg-white border border-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                {t.modal.close}
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = inspectedProduct.id;
                  setInspectedProductId(null);
                  onSelectProductForDemo(id);
                }}
                className="px-5 py-2 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors cursor-pointer"
              >
                {t.modal.bookDemoFor} {inspectedProduct.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
