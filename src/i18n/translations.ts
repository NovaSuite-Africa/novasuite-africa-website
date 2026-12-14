export type Language = 'en' | 'fr';

export interface TranslationContent {
  meta: {
    title: string;
  };
  nav: {
    products: string;
    capabilities: string;
    impact: string;
    deployment: string;
    contact: string;
    requestDemo: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kickerBrand: string;
    kickerLocation: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    overlayKicker: string;
    overlayTitle: string;
    metrics: { value: string; label: string }[];
    trustedLabel: string;
    trustedEntities: string[];
  };
  products: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    showingCount: (visible: number, total: number) => string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    inspectPrefix: string;
    bookDemo: string;
    modal: {
      closeAria: string;
      outcomeLabel: string;
      modulesTitle: string;
      close: string;
      bookDemoFor: string;
    };
  };
  capabilities: {
    sectionKicker: string;
    sectionTitle: string;
    securityFootnote: string;
    slaPrefix: string;
  };
  impact: {
    sectionKicker: string;
    sectionTitle: string;
    platformPrefix: string;
  };
  deployment: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    steps: { phase: string; title: string; detail: string }[];
    securityTitle: string;
    securityItems: { title: string; detail: string }[];
    faqTitle: string;
    faqs: { id: string; question: string; answer: string }[];
  };
  contact: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    officesLabel: string;
    officesValue: string;
    deskLabel: string;
    deskValue: string;
    slaLabel: string;
    slaValue: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      workEmail: string;
      workEmailPlaceholder: string;
      company: string;
      companyPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      product: string;
      teamSize: string;
      preferredLang: string;
      message: string;
      messagePlaceholder: string;
      privacyNote: string;
      submit: string;
    };
    confirmation: {
      title: string;
      bodyPrefix: string;
      bodyMiddle: string;
      bodySuffix: string;
      orgLabel: string;
      platformLabel: string;
      scaleLabel: string;
      resetButton: string;
    };
    teamSizes: string[];
  };
  footer: {
    tagline: string;
    regions: string;
    platformsTitle: string;
    navigationTitle: string;
    navLinks: {
      allProducts: string;
      architecture: string;
      impact: string;
      deployment: string;
      requestDemo: string;
    };
    languageLabel: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      title: 'NovaSuite Africa — Enterprise SaaS for African Businesses',
    },
    nav: {
      products: 'Products',
      capabilities: 'Capabilities',
      impact: 'Impact',
      deployment: 'Deployment',
      contact: 'Contact',
      requestDemo: 'Talk to Sales',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kickerBrand: 'Enterprise Software for Africa',
      kickerLocation: 'Conakry, Guinea',
      headline: 'Operational software built for African enterprises.',
      subtitle:
        'NovaSuite Africa builds nine production-grade SaaS platforms covering industrial maintenance, multi-branch retail, pharmacy compliance, hospitality, school systems, fuel networks, freight corridors, NGO impact, and real estate.',
      primaryCta: 'Schedule a Consultation',
      secondaryCta: 'Explore the 9 Platforms',
      imageAlt: 'NovaSuite Africa regional engineering campus and enterprise operations center',
      overlayKicker: 'Multi-Sector Cloud Infrastructure',
      overlayTitle: 'Local currency, Mobile Money, and offline-ready sync',
      metrics: [
        { value: '9', label: 'Specialized SaaS Suites' },
        { value: '14 Days', label: 'Guided Enterprise Rollout' },
        { value: '99.95%', label: 'Offline-Resilient Uptime' },
        { value: '12 Markets', label: 'West & Central Africa' },
      ],
      trustedLabel: 'Deployed across multi-site operators in West & Central Africa',
      trustedEntities: [
        'Groupe Horizon Plus',
        'Atlantique Fret',
        'Réseau Pharmaceutique du Plateau',
        'PetroGuinee Distribution',
        'ImmoOuest Gestion',
      ],
    },
    products: {
      sectionKicker: '01. Industry Platforms',
      sectionTitle: 'Nine purpose-built SaaS suites under one unified architecture.',
      sectionSubtitle:
        'Every NovaSuite product is tailored to West and Central African regulatory, tax, connectivity, and payment workflows—ready for single-site teams or multi-country groups.',
      searchLabel: 'Search NovaSuite products',
      searchPlaceholder: 'Search products or capabilities...',
      clearSearch: 'Clear product search',
      showingCount: (visible, total) => `Showing ${visible} of ${total} platforms`,
      emptyTitle: 'No platforms match your current filter.',
      emptySubtitle: 'Try clearing your search term or switching back to all solutions.',
      resetFilters: 'Reset Filters',
      inspectPrefix: 'Inspect',
      bookDemo: 'Request Quote',
      modal: {
        closeAria: 'Close product details',
        outcomeLabel: 'Verified Field Outcome',
        modulesTitle: 'Core Operational Modules',
        close: 'Close',
        bookDemoFor: 'Request Quote for',
      },
    },
    capabilities: {
      sectionKicker: '02. Platform Architecture',
      sectionTitle:
        'Engineered for connectivity realities, regional payments, and multi-site control.',
      securityFootnote: 'ISO-aligned role security · Automated daily backups',
      slaPrefix: 'SLA',
    },
    impact: {
      sectionKicker: '03. Verified Deployment Impact',
      sectionTitle: 'Measurable results across regional schools, fleets, and retail networks.',
      platformPrefix: 'Platform:',
    },
    deployment: {
      sectionKicker: '04. Enterprise Readiness & Governance',
      sectionTitle: 'Structured onboarding, bank-grade security, and clear procurement answers.',
      sectionSubtitle:
        'We guide your leadership and branch teams from legacy spreadsheets to full multi-site production in four structured phases—with dedicated local engineering support.',
      steps: [
        {
          phase: 'Days 1–3',
          title: 'Workflow Audit & Data Migration',
          detail:
            'Import existing product catalogs, student rosters, asset registries, or lease ledgers cleanly from Excel and legacy tools.',
        },
        {
          phase: 'Days 4–7',
          title: 'Branch & Fiscal Configuration',
          detail:
            'Configure local tax rules, OHADA journals, multi-currency pricing, Mobile Money gateways, and offline sync nodes.',
        },
        {
          phase: 'Days 8–11',
          title: 'Role-Based Staff Training',
          detail:
            'Hands-on French and English onboarding sessions for cashiers, field technicians, pharmacists, and finance managers.',
        },
        {
          phase: 'Days 12–14',
          title: 'Go-Live & Dedicated SLA Support',
          detail:
            'Supervised launch across all branches with 99.95% uptime monitoring and direct priority engineering channels.',
        },
      ],
      securityTitle: 'Security & Compliance Commitments',
      securityItems: [
        {
          title: 'AES-256 & TLS 1.3 Encryption',
          detail: 'All operational records and offline sync queues are encrypted at rest and in transit.',
        },
        {
          title: 'Immutable Audit Trails',
          detail: 'Every price edit, stock adjustment, and disbursement is logged with user ID and timestamp.',
        },
        {
          title: 'Automated Multi-Region Backups',
          detail: 'Continuous point-in-time recovery and daily isolated snapshots prevent data loss.',
        },
        {
          title: 'Cloud or Hybrid Hosting',
          detail: 'Deploy on sovereign-compliant regional cloud nodes or dedicated enterprise clusters.',
        },
      ],
      faqTitle: 'Executive & Procurement FAQ',
      faqs: [
        {
          id: 'faq-offline',
          question: 'Can our branches keep operating during internet or power disruptions?',
          answer:
            'Yes. CommercePro, PharmaPro, RestoPro, and MaintenaX include local offline queues that allow uninterrupted billing, barcode scanning, and inspection logging, syncing automatically when connectivity returns.',
        },
        {
          id: 'faq-momo',
          question: 'Which local payment and Mobile Money providers are supported?',
          answer:
            'Our finance core reconciles Orange Money, MTN MoMo, Wave, PayCard, bank transfers, and cash drawers in GNF, XOF, XAF, NGN, MAD, and USD with automated end-of-shift variance checks.',
        },
        {
          id: 'faq-migration',
          question: 'How do you handle migration from existing spreadsheets or legacy ERPs?',
          answer:
            'During onboarding, our data engineers validate and import your historical inventory, client balances, asset trees, or student records with zero downtime before your teams switch over.',
        },
        {
          id: 'faq-pricing',
          question: 'How is licensing structured for multi-branch enterprises?',
          answer:
            'Licensing scales transparently by active site or campus with unlimited read-only executive oversight, bundled onboarding, and optional multi-suite group agreements.',
        },
      ],
    },
    contact: {
      sectionKicker: '05. Direct Consultation',
      sectionTitle: 'Schedule a tailored deployment walkthrough.',
      sectionSubtitle:
        'Speak directly with our solutions architects in French or English. We map your existing branches, compliance needs, and data migration plan before deployment.',
      officesLabel: 'Headquarters',
      officesValue: 'Conakry, Guinea',
      deskLabel: 'Enterprise Desk',
      deskValue: 'novasuite.africa@gmail.com',
      slaLabel: 'Response Commitment',
      slaValue: 'Guided technical call scheduled within 1 business day',
      form: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Aminata Touré',
        workEmail: 'Work Email',
        workEmailPlaceholder: 'aminata@company.africa',
        company: 'Company or Institution',
        companyPlaceholder: 'Groupe Horizon Guinée',
        phone: 'Phone / WhatsApp (Optional)',
        phonePlaceholder: '+224 622 00 00 00',
        product: 'Product of Interest',
        teamSize: 'Organization Size',
        preferredLang: 'Preferred Call Language',
        message: 'Operational Scope & Timeline',
        messagePlaceholder:
          'Share your number of branches, locations, or key workflows to configure...',
        privacyNote: 'All inquiries are handled confidentially by NovaSuite Africa.',
        submit: 'Schedule Consultation',
      },
      confirmation: {
        title: 'Consultation Request Received',
        bodyPrefix: 'Thank you,',
        bodyMiddle: 'Our specialist team for',
        bodySuffix: 'will reach out within one business day to',
        orgLabel: 'Organization:',
        platformLabel: 'Platform:',
        scaleLabel: 'Team Scale:',
        resetButton: 'Send Another Inquiry',
      },
      teamSizes: ['1–15 staff', '16–50 staff', '51–250 staff', '250+ enterprise'],
    },
    footer: {
      tagline:
        'Professional SaaS engineering for African enterprises. Nine specialized cloud platforms built for operational reliability, local payments, and multi-site growth.',
      regions: 'Conakry, Guinea · Enterprise SaaS Across Africa',
      platformsTitle: 'Software Platforms',
      navigationTitle: 'Navigation',
      navLinks: {
        allProducts: 'All 9 Products',
        architecture: 'Platform Architecture',
        impact: 'Verified Impact',
        deployment: 'Deployment & Security',
        requestDemo: 'Schedule Consultation',
      },
      languageLabel: 'Language',
      copyright: '© 2026 NovaSuite Africa. All rights reserved.',
    },
  },
  fr: {
    meta: {
      title: 'NovaSuite Africa — Solutions SaaS d’entreprise pour l’Afrique',
    },
    nav: {
      products: 'Produits',
      capabilities: 'Architecture',
      impact: 'Impact',
      deployment: 'Déploiement',
      contact: 'Contact',
      requestDemo: 'Prendre rendez-vous',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
    },
    hero: {
      kickerBrand: 'Logiciels d’entreprise pour l’Afrique',
      kickerLocation: 'Conakry, Guinée',
      headline: 'Des logiciels métier conçus pour les entreprises africaines.',
      subtitle:
        'NovaSuite Africa développe neuf plateformes SaaS professionnelles couvrant la maintenance industrielle, le commerce multi-agences, la pharmacie, l’hôtellerie, la gestion scolaire, les stations-service, le transport, les ONG et l’immobilier.',
      primaryCta: 'Planifier une consultation',
      secondaryCta: 'Découvrir les 9 plateformes',
      imageAlt: 'Campus d’ingénierie et centre opérationnel NovaSuite Africa',
      overlayKicker: 'Infrastructure Cloud Multi-Secteurs',
      overlayTitle: 'Devises locales, Mobile Money et synchronisation hors ligne',
      metrics: [
        { value: '9', label: 'Suites SaaS spécialisées' },
        { value: '14 jours', label: 'Déploiement guidé clé en main' },
        { value: '99.95%', label: 'Continuité hors ligne garantie' },
        { value: '12 marchés', label: 'Afrique de l’Ouest et Centrale' },
      ],
      trustedLabel: 'Déployé chez des opérateurs multi-sites en Afrique de l’Ouest et Centrale',
      trustedEntities: [
        'Groupe Horizon Plus',
        'Atlantique Fret',
        'Réseau Pharmaceutique du Plateau',
        'PetroGuinee Distribution',
        'ImmoOuest Gestion',
      ],
    },
    products: {
      sectionKicker: '01. Plateformes Métiers',
      sectionTitle: 'Neuf suites SaaS spécialisées sur une architecture unifiée.',
      sectionSubtitle:
        'Chaque solution NovaSuite répond aux exigences réglementaires, fiscales, de connectivité et de paiement en Afrique—prête pour un site unique ou un groupe multi-pays.',
      searchLabel: 'Rechercher un produit NovaSuite',
      searchPlaceholder: 'Rechercher un produit ou module...',
      clearSearch: 'Effacer la recherche',
      showingCount: (visible, total) => `Affichage de ${visible} sur ${total} plateformes`,
      emptyTitle: 'Aucune plateforme ne correspond à votre recherche.',
      emptySubtitle: 'Essayez de réinitialiser les filtres ou de modifier votre recherche.',
      resetFilters: 'Réinitialiser les filtres',
      inspectPrefix: 'Découvrir',
      bookDemo: 'Demander un devis',
      modal: {
        closeAria: 'Fermer la fiche produit',
        outcomeLabel: 'Résultat terrain vérifié',
        modulesTitle: 'Modules opérationnels clés',
        close: 'Fermer',
        bookDemoFor: 'Demander un devis pour',
      },
    },
    capabilities: {
      sectionKicker: '02. Architecture Plateforme',
      sectionTitle:
        'Conçue pour la réalité terrain, les paiements locaux et le pilotage multi-sites.',
      securityFootnote: 'Sécurité par rôles · Sauvegardes automatiques quotidiennes',
      slaPrefix: 'SLA',
    },
    impact: {
      sectionKicker: '03. Impact Terrain Vérifié',
      sectionTitle:
        'Des résultats mesurables dans les écoles, flottes logistiques et réseaux commerciaux.',
      platformPrefix: 'Plateforme :',
    },
    deployment: {
      sectionKicker: '04. Déploiement & Gouvernance',
      sectionTitle: 'Intégration structurée, sécurité de niveau bancaire et réponses claires.',
      sectionSubtitle:
        'Nous accompagnons vos directions et équipes terrain de vos fichiers actuels jusqu’à la mise en production complète en quatre étapes, avec support local dédié.',
      steps: [
        {
          phase: 'Jours 1–3',
          title: 'Audit métier & migration de données',
          detail:
            'Importation fiable de vos catalogues, listes d’élèves, équipements ou baux depuis Excel et vos anciens systèmes.',
        },
        {
          phase: 'Jours 4–7',
          title: 'Paramétrage agences & fiscalité',
          detail:
            'Configuration des taxes locales, journaux OHADA, multi-devises, passerelles Mobile Money et nœuds hors ligne.',
        },
        {
          phase: 'Jours 8–11',
          title: 'Formation ciblée des équipes',
          detail:
            'Ateliers pratiques en français et anglais pour caissiers, techniciens terrain, pharmaciens et responsables financiers.',
        },
        {
          phase: 'Jours 12–14',
          title: 'Mise en production & support SLA',
          detail:
            'Lancement supervisé sur tous vos sites avec suivi de disponibilité 99,95 % et canal ingénierie prioritaire.',
        },
      ],
      securityTitle: 'Engagements Sécurité & Conformité',
      securityItems: [
        {
          title: 'Chiffrement AES-256 & TLS 1.3',
          detail:
            'Toutes les données opérationnelles et files de synchronisation hors ligne sont chiffrées au repos et en transit.',
        },
        {
          title: 'Journaux d’audit infalsifiables',
          detail:
            'Chaque modification de prix, mouvement de stock ou décaissement est tracé avec auteur et horodatage.',
        },
        {
          title: 'Sauvegardes multi-zones automatisées',
          detail:
            'Restauration continue à un instant T et clichés quotidiens isolés contre toute perte de données.',
        },
        {
          title: 'Hébergement Cloud ou Hybride',
          detail:
            'Déploiement sur nœuds cloud régionaux conformes ou clusters dédiés pour les grands groupes.',
        },
      ],
      faqTitle: 'Questions Fréquentes Directions & Achats',
      faqs: [
        {
          id: 'faq-offline',
          question: 'Nos agences peuvent-elles travailler sans connexion internet continue ?',
          answer:
            'Oui. CommercePro, PharmaPro, RestoPro et MaintenaX disposent d’un mode hors ligne sécurisé permettant de facturer, scanner et enregistrer les interventions sans interruption, avec synchronisation automatique au retour du réseau.',
        },
        {
          id: 'faq-momo',
          question: 'Quels moyens de paiement locaux et Mobile Money sont intégrés ?',
          answer:
            'Notre cœur financier rapproche Orange Money, MTN MoMo, Wave, PayCard, virements bancaires et caisses espèces en GNF, XOF, XAF, NGN, MAD et USD avec contrôle d’écarts par vacation.',
        },
        {
          id: 'faq-migration',
          question: 'Comment reprenez-vous nos données depuis Excel ou un ancien logiciel ?',
          answer:
            'Durant les premiers jours, nos ingénieurs nettoient et importent vos stocks, soldes clients, parcs machines ou dossiers scolaires sans interruption de votre activité.',
        },
        {
          id: 'faq-pricing',
          question: 'Comment fonctionne la tarification pour les groupes multi-sites ?',
          answer:
            'Les licences évoluent de manière transparente par site ou campus actif, incluant la supervision direction illimitée, la formation initiale et des accords groupe multi-produits.',
        },
      ],
    },
    contact: {
      sectionKicker: '05. Consultation Directe',
      sectionTitle: 'Planifiez un échange adapté à votre activité.',
      sectionSubtitle:
        'Échangez directement avec nos architectes solutions en français ou en anglais. Nous analysons vos sites, obligations de conformité et plan de migration avant déploiement.',
      officesLabel: 'Siège Social',
      officesValue: 'Conakry, Guinée',
      deskLabel: 'Contact Entreprise',
      deskValue: 'novasuite.africa@gmail.com',
      slaLabel: 'Engagement de réponse',
      slaValue: 'Appel technique planifié sous 1 jour ouvré',
      form: {
        fullName: 'Nom complet',
        fullNamePlaceholder: 'Aminata Touré',
        workEmail: 'Email professionnel',
        workEmailPlaceholder: 'aminata@entreprise.africa',
        company: 'Entreprise ou institution',
        companyPlaceholder: 'Groupe Horizon Guinée',
        phone: 'Téléphone / WhatsApp (Optionnel)',
        phonePlaceholder: '+224 622 00 00 00',
        product: 'Solution souhaitée',
        teamSize: 'Taille de l’organisation',
        preferredLang: 'Langue de l’échange',
        message: 'Périmètre opérationnel & calendrier',
        messagePlaceholder:
          'Indiquez votre nombre de sites, villes ou besoins prioritaires à configurer...',
        privacyNote: 'Toutes les demandes sont traitées de manière confidentielle par NovaSuite Africa.',
        submit: 'Planifier la consultation',
      },
      confirmation: {
        title: 'Demande de consultation enregistrée',
        bodyPrefix: 'Merci,',
        bodyMiddle: 'Notre équipe dédiée à',
        bodySuffix: 'vous contactera sous un jour ouvré à l’adresse',
        orgLabel: 'Organisation :',
        platformLabel: 'Plateforme :',
        scaleLabel: 'Taille d’équipe :',
        resetButton: 'Envoyer une autre demande',
      },
      teamSizes: ['1–15 personnes', '16–50 personnes', '51–250 personnes', '250+ entreprise'],
    },
    footer: {
      tagline:
        'Ingénierie SaaS professionnelle pour les entreprises africaines. Neuf plateformes cloud spécialisées conçues pour la fiabilité terrain, les paiements locaux et la croissance multi-sites.',
      regions: 'Conakry, Guinée · Solutions SaaS pour l’Afrique',
      platformsTitle: 'Plateformes Logicielles',
      navigationTitle: 'Navigation',
      navLinks: {
        allProducts: 'Les 9 produits',
        architecture: 'Architecture',
        impact: 'Impact vérifié',
        deployment: 'Déploiement & Sécurité',
        requestDemo: 'Planifier un échange',
      },
      languageLabel: 'Langue',
      copyright: '© 2026 NovaSuite Africa. Tous droits réservés.',
    },
  },
};
