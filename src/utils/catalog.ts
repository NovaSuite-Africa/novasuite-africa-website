import type { ProductItem, ProductSector } from '../data/products';
import type { Language } from '../i18n/translations';

export interface ContactFormInput {
  fullName: string;
  workEmail: string;
  companyName: string;
  phone: string;
  productId: string;
  teamSize: string;
  preferredLang: Language;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormInput, string>>;

export function filterProducts(
  products: ProductItem[],
  sector: 'all' | ProductSector,
  searchQuery: string,
): ProductItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSector = sector === 'all' || product.sector === sector;
    if (!matchesSector) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchable = [
      product.name,
      product.sectorLabel,
      product.tagline,
      product.summary,
      product.deploymentScope,
      ...product.capabilities,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const VALIDATION_MESSAGES: Record<
  Language,
  {
    fullName: string;
    emailRequired: string;
    emailInvalid: string;
    company: string;
    product: string;
    phone: string;
    message: string;
  }
> = {
  en: {
    fullName: 'Please enter your full name (at least 2 characters).',
    emailRequired: 'Work email is required.',
    emailInvalid: 'Please enter a valid email address.',
    company: 'Please enter your company or organization name.',
    product: 'Please select a NovaSuite product.',
    phone: 'Please enter a valid phone number or leave blank.',
    message: 'Please describe your operational needs (at least 10 characters).',
  },
  fr: {
    fullName: 'Veuillez saisir votre nom complet (au moins 2 caractères).',
    emailRequired: 'L’email professionnel est requis.',
    emailInvalid: 'Veuillez saisir une adresse email valide.',
    company: 'Veuillez indiquer le nom de votre entreprise ou institution.',
    product: 'Veuillez sélectionner une solution NovaSuite.',
    phone: 'Veuillez saisir un numéro valide ou laisser vide.',
    message: 'Veuillez décrire vos besoins opérationnels (au moins 10 caractères).',
  },
};

export function validateContactForm(
  input: ContactFormInput,
  lang: Language = 'en',
): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const msg = VALIDATION_MESSAGES[lang];
  const errors: ContactFormErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = msg.fullName;
  }

  const trimmedEmail = input.workEmail.trim();
  if (!trimmedEmail) {
    errors.workEmail = msg.emailRequired;
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.workEmail = msg.emailInvalid;
  }

  if (!input.companyName.trim() || input.companyName.trim().length < 2) {
    errors.companyName = msg.company;
  }

  if (!input.productId.trim()) {
    errors.productId = msg.product;
  }

  if (input.phone.trim()) {
    const digits = input.phone.replace(/[^\d]/g, '');
    if (digits.length < 7) {
      errors.phone = msg.phone;
    }
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = msg.message;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
