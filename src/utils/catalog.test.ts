import test from 'node:test';
import assert from 'node:assert/strict';
import { getProducts, PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../i18n/translations';
import { filterProducts, validateContactForm } from './catalog';

test('catalog contains all 9 required NovaSuite Africa products in both EN and FR', () => {
  const expectedNames = [
    'MaintenaX',
    'CommercePro',
    'PharmaPro',
    'RestoPro',
    'SmartSchool ERP Guinée',
    'PetroCore',
    'TransLogix',
    'Impact360',
    'ImmoSphere',
  ];

  for (const lang of ['en', 'fr'] as const) {
    const items = getProducts(lang);
    assert.equal(items.length, 9);
    for (const name of expectedNames) {
      assert.ok(
        items.some((p) => p.name === name),
        `Missing expected product (${lang}): ${name}`,
      );
    }
  }
});

test('filterProducts filters accurately by sector and search query', () => {
  const all = filterProducts(PRODUCTS, 'all', '');
  assert.equal(all.length, 9);

  const commerce = filterProducts(PRODUCTS, 'commerce', '');
  assert.equal(commerce.length, 3);
  assert.deepEqual(
    commerce.map((p) => p.name),
    ['CommercePro', 'PharmaPro', 'RestoPro'],
  );

  const guineeQuery = filterProducts(PRODUCTS, 'all', 'Guinée');
  assert.equal(guineeQuery.length, 1);
  assert.equal(guineeQuery[0].name, 'SmartSchool ERP Guinée');

  const frQuery = filterProducts(getProducts('fr'), 'operations', 'carburant');
  assert.equal(frQuery.length, 2);
  assert.ok(frQuery.some((p) => p.name === 'PetroCore'));
  assert.ok(frQuery.some((p) => p.name === 'TransLogix'));
});

test('validateContactForm rejects empty or invalid inputs in EN and FR and accepts valid submissions', () => {
  const emptyEn = validateContactForm(
    {
      fullName: '',
      workEmail: '',
      companyName: '',
      phone: '',
      productId: '',
      teamSize: '16–50 staff',
      preferredLang: 'en',
      message: '',
    },
    'en',
  );
  assert.equal(emptyEn.isValid, false);
  assert.match(emptyEn.errors.workEmail ?? '', /required/i);

  const emptyFr = validateContactForm(
    {
      fullName: '',
      workEmail: 'bad-email',
      companyName: '',
      phone: '123',
      productId: 'commercepro',
      teamSize: '16–50 personnes',
      preferredLang: 'fr',
      message: 'court',
    },
    'fr',
  );
  assert.equal(emptyFr.isValid, false);
  assert.match(emptyFr.errors.workEmail ?? '', /valide/i);
  assert.match(emptyFr.errors.fullName ?? '', /Veuillez/i);

  const validResult = validateContactForm(
    {
      fullName: 'Aminata Touré',
      workEmail: 'aminata@guineedist.gn',
      companyName: 'Guinée Distribution SA',
      phone: '+224 622 00 11 22',
      productId: 'commercepro',
      teamSize: '51–250 staff',
      preferredLang: 'fr',
      message: 'We need multi-branch inventory and Mobile Money POS across 8 depots.',
    },
    'en',
  );
  assert.equal(validResult.isValid, true);
  assert.deepEqual(validResult.errors, {});
});

test('translations dictionary contains matching structured sections, Conakry location, and official email without demo text', () => {
  assert.equal(TRANSLATIONS.en.deployment.steps.length, 4);
  assert.equal(TRANSLATIONS.fr.deployment.steps.length, 4);
  assert.equal(TRANSLATIONS.en.deployment.faqs.length, 4);
  assert.equal(TRANSLATIONS.fr.deployment.faqs.length, 4);

  assert.equal(TRANSLATIONS.en.contact.deskValue, 'novasuite.africa@gmail.com');
  assert.equal(TRANSLATIONS.fr.contact.deskValue, 'novasuite.africa@gmail.com');
  assert.match(TRANSLATIONS.en.contact.officesValue, /Conakry/);
  assert.match(TRANSLATIONS.fr.contact.officesValue, /Conakry/);

  const serialized = JSON.stringify(TRANSLATIONS);
  assert.doesNotMatch(serialized, /\b(demo|démo|démonstration)\b/i);
});
