import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/products';
import { TRANSLATIONS, type Language } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductsSection } from './components/ProductsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { DeploymentSection } from './components/DeploymentSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang === 'fr' || urlLang === 'en') {
    return urlLang;
  }
  try {
    const saved = window.localStorage.getItem('novasuite_lang');
    if (saved === 'fr' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = TRANSLATIONS[lang].meta.title;
    try {
      window.localStorage.setItem('novasuite_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const scrollToContact = (productId?: string) => {
    if (productId) {
      setSelectedProductId(productId);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        onRequestDemo={() => scrollToContact()}
      />
      <main className="flex-1">
        <HeroSection
          lang={lang}
          onChangeLang={setLang}
          onScheduleConsultation={() => scrollToContact()}
        />
        <ProductsSection
          lang={lang}
          onSelectProductForDemo={(id) => scrollToContact(id)}
        />
        <FeaturesSection lang={lang} />
        <DeploymentSection lang={lang} />
        <ContactSection lang={lang} selectedProductId={selectedProductId} />
      </main>
      <Footer
        lang={lang}
        onChangeLang={setLang}
        onSelectProductForDemo={(id) => scrollToContact(id)}
      />
    </div>
  );
}
