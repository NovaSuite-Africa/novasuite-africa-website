import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { getProducts } from '../data/products';
import { TRANSLATIONS, type Language } from '../i18n/translations';
import {
  validateContactForm,
  type ContactFormErrors,
  type ContactFormInput,
} from '../utils/catalog';

interface ContactSectionProps {
  lang: Language;
  selectedProductId: string;
}

export function ContactSection({ lang, selectedProductId }: ContactSectionProps) {
  const t = TRANSLATIONS[lang].contact;
  const products = getProducts(lang);

  const [formState, setFormState] = useState<ContactFormInput>({
    fullName: '',
    workEmail: '',
    companyName: '',
    phone: '',
    productId: selectedProductId || products[0].id,
    teamSize: t.teamSizes[1],
    preferredLang: lang,
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<ContactFormInput | null>(null);

  useEffect(() => {
    setFormState((prev) => ({
      ...prev,
      teamSize: TRANSLATIONS[lang].contact.teamSizes[1],
      preferredLang: lang,
    }));
    setErrors({});
  }, [lang]);

  useEffect(() => {
    if (selectedProductId) {
      setFormState((prev) => ({ ...prev, productId: selectedProductId }));
      setSubmittedRecord(null);
    }
  }, [selectedProductId]);

  const handleFieldChange = (field: keyof ContactFormInput, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactForm(formState, lang);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord(formState);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setFormState({
      fullName: '',
      workEmail: '',
      companyName: '',
      phone: '',
      productId: selectedProductId || products[0].id,
      teamSize: t.teamSizes[1],
      preferredLang: lang,
      message: '',
    });
    setErrors({});
  };

  const selectedProductName =
    products.find((p) => p.id === (submittedRecord?.productId ?? formState.productId))?.name ??
    'NovaSuite Platform';

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#1D4ED8] tracking-tight">
              {t.sectionKicker}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-950 tracking-tight text-balance">
              {t.sectionTitle}
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {t.sectionSubtitle}
            </p>

            <div className="mt-8 space-y-5 pt-8 border-t border-slate-200">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">{t.officesLabel}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{t.officesValue}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">{t.deskLabel}</p>
                  <a
                    href={`mailto:${t.deskValue}`}
                    className="text-sm text-slate-600 hover:text-[#1D4ED8] mt-0.5 inline-block transition-colors"
                  >
                    {t.deskValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#C2410C] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">{t.slaLabel}</p>
                  <p className="text-sm text-slate-600 mt-0.5">{t.slaValue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Lead Form Column */}
          <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8">
            {submittedRecord ? (
              <div data-testid="contact-confirmation" className="py-6 space-y-5">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold text-slate-950">
                    {t.confirmation.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {t.confirmation.bodyPrefix}{' '}
                    <span className="font-semibold text-slate-900">
                      {submittedRecord.fullName}
                    </span>
                    . {t.confirmation.bodyMiddle}{' '}
                    <span className="font-semibold text-[#1D4ED8]">
                      {selectedProductName}
                    </span>{' '}
                    {t.confirmation.bodySuffix}{' '}
                    <span className="font-semibold text-slate-900">
                      {submittedRecord.workEmail}
                    </span>
                    .
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-slate-200 text-sm space-y-1.5">
                  <p className="text-slate-600">
                    {t.confirmation.orgLabel}{' '}
                    <span className="font-medium text-slate-950">
                      {submittedRecord.companyName}
                    </span>
                  </p>
                  <p className="text-slate-600">
                    {t.confirmation.platformLabel}{' '}
                    <span className="font-medium text-slate-950">{selectedProductName}</span>
                  </p>
                  <p className="text-slate-600">
                    {t.confirmation.scaleLabel}{' '}
                    <span className="font-medium text-slate-950">
                      {submittedRecord.teamSize}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E3A8A] rounded-lg transition-colors cursor-pointer"
                >
                  {t.confirmation.resetButton}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.fullName} <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      type="text"
                      value={formState.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder={t.form.fullNamePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg focus:outline-none transition-colors ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-700'
                          : 'border-slate-300 focus:border-blue-700'
                      }`}
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-workEmail"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.workEmail} <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="contact-workEmail"
                      type="email"
                      value={formState.workEmail}
                      onChange={(e) => handleFieldChange('workEmail', e.target.value)}
                      aria-invalid={Boolean(errors.workEmail)}
                      placeholder={t.form.workEmailPlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg focus:outline-none transition-colors ${
                        errors.workEmail
                          ? 'border-red-600 focus:border-red-700'
                          : 'border-slate-300 focus:border-blue-700'
                      }`}
                    />
                    {errors.workEmail && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.workEmail}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-companyName"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.company} <span className="text-[#C2410C]">*</span>
                    </label>
                    <input
                      id="contact-companyName"
                      type="text"
                      value={formState.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      aria-invalid={Boolean(errors.companyName)}
                      placeholder={t.form.companyPlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg focus:outline-none transition-colors ${
                        errors.companyName
                          ? 'border-red-600 focus:border-red-700'
                          : 'border-slate-300 focus:border-blue-700'
                      }`}
                    />
                    {errors.companyName && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.companyName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.phone}
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder={t.form.phonePlaceholder}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg focus:outline-none transition-colors ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-700'
                          : 'border-slate-300 focus:border-blue-700'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="contact-product"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.product} <span className="text-[#C2410C]">*</span>
                    </label>
                    <select
                      id="contact-product"
                      value={formState.productId}
                      onChange={(e) => handleFieldChange('productId', e.target.value)}
                      aria-invalid={Boolean(errors.productId)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:outline-none transition-colors"
                    >
                      {products.map((product) => (
                        <option key={product.id} value={product.id}>
                          {product.name} — {product.sectorLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-teamSize"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.teamSize}
                    </label>
                    <select
                      id="contact-teamSize"
                      value={formState.teamSize}
                      onChange={(e) => handleFieldChange('teamSize', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:outline-none transition-colors"
                    >
                      {t.teamSizes.map((size) => (
                        <option key={size} value={size}>
                          {size}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-preferredLang"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      {t.form.preferredLang}
                    </label>
                    <select
                      id="contact-preferredLang"
                      value={formState.preferredLang}
                      onChange={(e) =>
                        handleFieldChange('preferredLang', e.target.value as Language)
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border border-slate-300 rounded-lg focus:border-blue-700 focus:outline-none transition-colors"
                    >
                      <option value="fr">Français</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    {t.form.message} <span className="text-[#C2410C]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formState.message}
                    onChange={(e) => handleFieldChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    placeholder={t.form.messagePlaceholder}
                    className={`w-full px-3.5 py-2.5 text-sm text-slate-950 bg-white border rounded-lg focus:outline-none transition-colors ${
                      errors.message
                        ? 'border-red-600 focus:border-red-700'
                        : 'border-slate-300 focus:border-blue-700'
                    }`}
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-slate-500">{t.form.privacyNote}</p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#C2410C] hover:bg-[#9A3412] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C2410C]"
                  >
                    {t.form.submit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
