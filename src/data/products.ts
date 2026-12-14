import type { Language } from '../i18n/translations';

export type ProductSector = 'commerce' | 'operations' | 'institutions';

export interface ProductItem {
  id: string;
  name: string;
  sector: ProductSector;
  sectorLabel: string;
  tagline: string;
  summary: string;
  deploymentScope: string;
  accentTone: 'blue' | 'orange';
  iconName:
    | 'wrench'
    | 'store'
    | 'pill'
    | 'utensils'
    | 'graduation'
    | 'fuel'
    | 'truck'
    | 'globe'
    | 'building';
  capabilities: string[];
  outcomeMetric: string;
  outcomeContext: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
  imageCaption: string;
  imageAlt: string;
}

export interface ImpactCase {
  id: string;
  sector: string;
  region: string;
  organization: string;
  productUsed: string;
  metric: string;
  quote: string;
  authorName: string;
  authorRole: string;
}

const SECTOR_FILTERS_BY_LANG: Record<
  Language,
  { id: 'all' | ProductSector; label: string }[]
> = {
  en: [
    { id: 'all', label: 'All Solutions' },
    { id: 'commerce', label: 'Commerce & Hospitality' },
    { id: 'operations', label: 'Energy & Fleet' },
    { id: 'institutions', label: 'Education & Impact' },
  ],
  fr: [
    { id: 'all', label: 'Toutes les solutions' },
    { id: 'commerce', label: 'Commerce & Hôtellerie' },
    { id: 'operations', label: 'Énergie & Flotte' },
    { id: 'institutions', label: 'Éducation & Impact' },
  ],
};

const PRODUCTS_EN: ProductItem[] = [
  {
    id: 'maintenax',
    name: 'MaintenaX',
    sector: 'operations',
    sectorLabel: 'Industrial CMMS',
    tagline: 'Preventive asset maintenance and spare-parts control.',
    summary:
      'Schedule preventive interventions, dispatch field technicians with offline mobile checklists, and eliminate unplanned equipment downtime across industrial sites.',
    deploymentScope: 'Manufacturing · Mining · Facilities',
    accentTone: 'blue',
    iconName: 'wrench',
    capabilities: [
      'Automated preventive maintenance calendars and meter triggers',
      'Mobile technician work orders with offline photo verification',
      'Spare-parts stock valuation and minimum-threshold reorders',
      'Mean Time Between Failures (MTBF) and SLA compliance audit logs',
    ],
    outcomeMetric: '-38% Unplanned Downtime',
    outcomeContext: 'Measured across 14 industrial sites within 6 months',
  },
  {
    id: 'commercepro',
    name: 'CommercePro',
    sector: 'commerce',
    sectorLabel: 'Retail & Wholesale ERP',
    tagline: 'Multi-branch point of sale, stock, and supplier accounting.',
    summary:
      'Unify retail checkouts, wholesale invoicing, and warehouse inventory transfers in real time with native Mobile Money reconciliation and multi-currency pricing.',
    deploymentScope: 'Supermarkets · Distributors',
    accentTone: 'orange',
    iconName: 'store',
    capabilities: [
      'Offline-resilient POS terminals with instant thermal & e-receipts',
      'Multi-warehouse transfer orders and landed-cost valuation',
      'Orange Money, MTN MoMo, and Wave settlement reconciliation',
      'OHADA-compliant sales journals and VAT export packs',
    ],
    outcomeMetric: '99.4% Stock Accuracy',
    outcomeContext: 'Across multi-branch retail networks in West Africa',
    imageSrc: '/src/assets/images/feature_retail_pharmacy_1796823626447.jpg',
    imageAlt: 'Modern retail and pharmacy counter running CommercePro',
  },
  {
    id: 'pharmapro',
    name: 'PharmaPro',
    sector: 'commerce',
    sectorLabel: 'Pharmacy Operations',
    tagline: 'Batch traceability, expiry alerts, and prescription control.',
    summary:
      'Safeguard cold-chain inventory and streamline counter dispensing with automated FEFO lot rotation, insurance split-billing, and regulatory narcotics ledgers.',
    deploymentScope: 'Pharmacies · Medical Depots',
    accentTone: 'blue',
    iconName: 'pill',
    capabilities: [
      'FEFO batch tracking with 90/60/30-day expiry warning queues',
      'Fast barcode counter dispensing and mutual insurance billing',
      'Direct replenishment links to certified pharmaceutical wholesalers',
      'Controlled substance registers and ministry inspection reports',
    ],
    outcomeMetric: '-64% Expired Stock Loss',
    outcomeContext: 'Average reduction in first year across 85+ pharmacies',
  },
  {
    id: 'restopro',
    name: 'RestoPro',
    sector: 'commerce',
    sectorLabel: 'Hospitality & F&B',
    tagline: 'Table service, kitchen routing, and recipe margin tracking.',
    summary:
      'Connect dining floor tablets directly to kitchen display stations while tracking ingredient yields, supplier costs, and daily shift cash-ups.',
    deploymentScope: 'Restaurants · Hotels',
    accentTone: 'orange',
    iconName: 'utensils',
    capabilities: [
      'Interactive floor plans with split bills and table transfers',
      'Real-time Kitchen Display System (KDS) course pacing',
      'Ingredient-level recipe costing and waste variance alerts',
      'Automated end-of-shift Z-reports and server performance logs',
    ],
    outcomeMetric: '+18% Kitchen Throughput',
    outcomeContext: 'Peak service speed improvement across multi-venue groups',
  },
  {
    id: 'smartschool-erp-guinee',
    name: 'SmartSchool ERP Guinée',
    sector: 'institutions',
    sectorLabel: 'Education ERP',
    tagline: 'Admissions, academic grading, and tuition collection for Guinea.',
    summary:
      'Purpose-built for Guinean and Francophone schools—automating national curriculum bulletins, class timetables, attendance SMS alerts, and tuition installments.',
    deploymentScope: 'Schools · Universities',
    accentTone: 'blue',
    iconName: 'graduation',
    capabilities: [
      'National grading scales, coefficient rules, and printable report cards',
      'Tuition installment plans with Mobile Money payment tracking',
      'Parent & student portals with real-time absence notifications',
      'Staff payroll, contract tracking, and ministry census exports',
    ],
    outcomeMetric: '94% On-Time Tuition',
    outcomeContext: 'Collection rate uplift across partner schools in Conakry',
  },
  {
    id: 'petrocore',
    name: 'PetroCore',
    sector: 'operations',
    sectorLabel: 'Fuel & Energy',
    tagline: 'Forecourt pump control, tank dipping, and fleet fuel cards.',
    summary:
      'Monitor underground tank levels, reconcile pump meter readings per shift, and manage B2B corporate fuel vouchers across nationwide service-station networks.',
    deploymentScope: 'Service Stations · Fuel Marketers',
    accentTone: 'orange',
    iconName: 'fuel',
    capabilities: [
      'Shift-by-shift pump meter vs. tank dip variance detection',
      'Corporate fleet card limits, driver PINs, and consolidated billing',
      'Depot tanker loading manifests and transit loss reconciliation',
      'Automated pricing updates and regulated margin reporting',
    ],
    outcomeMetric: '0.2% Max Variance',
    outcomeContext: 'Tightened daily stock reconciliation across station networks',
    imageSrc: '/src/assets/images/feature_energy_industrial_1796823628855.jpg',
    imageAlt: 'Modern illuminated service station canopy managed by PetroCore',
  },
  {
    id: 'translogix',
    name: 'TransLogix',
    sector: 'operations',
    sectorLabel: 'Freight & Fleet',
    tagline: 'Corridor dispatch, waybill billing, and vehicle maintenance.',
    summary:
      'Coordinate regional trucking corridors from port gate-out to final delivery with live route checkpoints, fuel-per-kilometer analytics, and customs document vaults.',
    deploymentScope: 'Haulage · Port Logistics',
    accentTone: 'blue',
    iconName: 'truck',
    capabilities: [
      'Electronic waybills, border-crossing milestones, and POD capture',
      'Trip profitability engine tracking fuel, tolls, and driver allowances',
      'Preventive tire, oil, and technical inspection alerts per chassis',
      'Client shipment portal with automated milestone notifications',
    ],
    outcomeMetric: '+24% Fleet Utilization',
    outcomeContext: 'Turnaround efficiency gain on West African trade corridors',
    imageSrc: '/src/assets/images/feature_logistics_fleet_1796823626511.jpg',
    imageAlt: 'Port freight corridor and intermodal containers tracked with TransLogix',
  },
  {
    id: 'impact360',
    name: 'Impact360',
    sector: 'institutions',
    sectorLabel: 'NGO & Impact',
    tagline: 'Grant budgets, field M&E, and donor-ready compliance reporting.',
    summary:
      'Give NGOs and development foundations real-time visibility from field data collection to multi-donor fund accounting—aligned with international audit standards.',
    deploymentScope: 'NGOs · Foundations · Agencies',
    accentTone: 'orange',
    iconName: 'globe',
    capabilities: [
      'Offline mobile beneficiary surveys with GPS and photo proof',
      'Multi-donor budget lines with real-time burn-rate controls',
      'Logical framework KPI tracking across regions and cohorts',
      'One-click audit trails and donor-formatted financial exports',
    ],
    outcomeMetric: '3x Faster Donor Audits',
    outcomeContext: 'Reporting cycle reduction across multi-country programs',
  },
  {
    id: 'immosphere',
    name: 'ImmoSphere',
    sector: 'institutions',
    sectorLabel: 'Real Estate & PropTech',
    tagline: 'Lease administration, rent automation, and owner statements.',
    summary:
      'Manage residential portfolios, commercial towers, and developer sales with automated rent notices, maintenance ticketing, and transparent landlord payouts.',
    deploymentScope: 'Agencies · Developers · Estates',
    accentTone: 'blue',
    iconName: 'building',
    capabilities: [
      'Automated monthly rent invoicing, penalties, and receipting',
      'Tenant maintenance requests routed to vetted contractors',
      'Owner portal with itemized charge deductions and net yields',
      'Off-plan property sales schedules and milestone payment tracking',
    ],
    outcomeMetric: '97% Rent Collection',
    outcomeContext: 'Achieved within 90 days of automating tenant reminders',
  },
];

const PRODUCTS_FR: ProductItem[] = [
  {
    id: 'maintenax',
    name: 'MaintenaX',
    sector: 'operations',
    sectorLabel: 'GMAO Industrielle',
    tagline: 'Maintenance préventive des actifs et gestion des pièces détachées.',
    summary:
      'Planifiez les interventions préventives, affectez vos techniciens avec fiches mobiles hors ligne et réduisez les arrêts imprévus sur vos sites industriels.',
    deploymentScope: 'Industrie · Mines · Infrastructures',
    accentTone: 'blue',
    iconName: 'wrench',
    capabilities: [
      'Calendriers automatisés de maintenance préventive et seuils compteurs',
      'Ordres de travail mobiles avec preuves photo hors ligne',
      'Valorisation des stocks de pièces et réapprovisionnement automatique',
      'Suivi MTBF et journaux de conformité SLA pour audits techniques',
    ],
    outcomeMetric: '-38 % d’arrêts imprévus',
    outcomeContext: 'Mesuré sur 14 sites industriels en 6 mois',
  },
  {
    id: 'commercepro',
    name: 'CommercePro',
    sector: 'commerce',
    sectorLabel: 'ERP Retail & Gros',
    tagline: 'Caisse multi-agences, stocks et comptabilité fournisseurs.',
    summary:
      'Unifiez vos points de vente, facturations gros et transferts inter-entrepôts en temps réel avec rapprochement Mobile Money et tarification multi-devises.',
    deploymentScope: 'Supermarchés · Distributeurs',
    accentTone: 'orange',
    iconName: 'store',
    capabilities: [
      'Caisses résilientes hors ligne avec tickets thermiques et électroniques',
      'Bons de transfert multi-dépôts et valorisation au coût rendu',
      'Rapprochement natif Orange Money, MTN MoMo et Wave',
      'Journaux de ventes conformes OHADA et exports TVA',
    ],
    outcomeMetric: '99,4 % de précision stock',
    outcomeContext: 'Sur les réseaux retail multi-agences en Afrique de l’Ouest',
    imageSrc: '/src/assets/images/feature_retail_pharmacy_1796823626447.jpg',
    imageAlt: 'Comptoir commercial et pharmacie moderne équipé de CommercePro',
  },
  {
    id: 'pharmapro',
    name: 'PharmaPro',
    sector: 'commerce',
    sectorLabel: 'Gestion Officinale',
    tagline: 'Traçabilité des lots, alertes péremption et délivrance sécurisée.',
    summary:
      'Protégez la chaîne du froid et accélérez la délivrance au comptoir grâce à la rotation FEFO automatisée, le tiers-payant mutuelles et les registres réglementaires.',
    deploymentScope: 'Pharmacies · Grossistes-répartiteurs',
    accentTone: 'blue',
    iconName: 'pill',
    capabilities: [
      'Suivi FEFO des lots avec alertes de péremption à 90/60/30 jours',
      'Vente rapide par code-barres et facturation mutuelles / assurances',
      'Commandes directes vers les répartiteurs pharmaceutiques agréés',
      'Registres des substances contrôlées et rapports d’inspection',
    ],
    outcomeMetric: '-64 % de pertes périmées',
    outcomeContext: 'Réduction moyenne dès la première année sur 85+ officines',
  },
  {
    id: 'restopro',
    name: 'RestoPro',
    sector: 'commerce',
    sectorLabel: 'Hôtellerie & Restauration',
    tagline: 'Service en salle, écrans cuisine et maîtrise des marges.',
    summary:
      'Reliez les tablettes de salle directement aux postes cuisine tout en suivant les fiches techniques, coûts matières et clôtures de caisse par vacation.',
    deploymentScope: 'Restaurants · Hôtels',
    accentTone: 'orange',
    iconName: 'utensils',
    capabilities: [
      'Plan de salle interactif, notes séparées et transferts de tables',
      'Écran cuisine temps réel (KDS) et cadencement des envois',
      'Coût recette par ingrédient et alertes d’écart matière',
      'Rapports Z de fin de service et suivi de performance serveurs',
    ],
    outcomeMetric: '+18 % de cadence cuisine',
    outcomeContext: 'Gain de vitesse en heures de pointe sur groupes multi-sites',
  },
  {
    id: 'smartschool-erp-guinee',
    name: 'SmartSchool ERP Guinée',
    sector: 'institutions',
    sectorLabel: 'ERP Éducation',
    tagline: 'Admissions, bulletins scolaires et suivi des frais en Guinée.',
    summary:
      'Conçu pour les écoles guinéennes et francophones : gestion des bulletins officiels, emplois du temps, alertes SMS d’absence et échéanciers Mobile Money.',
    deploymentScope: 'Écoles · Lycées · Universités',
    accentTone: 'blue',
    iconName: 'graduation',
    capabilities: [
      'Barèmes nationaux, coefficients et édition automatisée des bulletins',
      'Échéanciers de scolarité avec encaissement Mobile Money suivi',
      'Portails parents et élèves avec notifications d’absence en direct',
      'Paie du personnel, contrats et exports statistiques ministériels',
    ],
    outcomeMetric: '94 % de recouvrement à temps',
    outcomeContext: 'Hausse du taux d’encaissement dans les établissements à Conakry',
  },
  {
    id: 'petrocore',
    name: 'PetroCore',
    sector: 'operations',
    sectorLabel: 'Carburants & Énergie',
    tagline: 'Contrôle des pompes, jaugeage cuves et cartes flotte B2B.',
    summary:
      'Surveillez les niveaux de cuves souterraines, rapprochez les index de pompes par équipe et gérez les bons carburant entreprise sur tout votre réseau.',
    deploymentScope: 'Stations-service · Marketeurs',
    accentTone: 'orange',
    iconName: 'fuel',
    capabilities: [
      'Détection d’écarts par vacation entre index pompes et jaugeages',
      'Cartes flotte B2B avec plafonds, codes PIN chauffeurs et factures groupées',
      'Bons de chargement dépôt et contrôle des pertes en transit',
      'Mise à jour centralisée des prix et états de marges réglementées',
    ],
    outcomeMetric: '0,2 % d’écart maximal',
    outcomeContext: 'Rapprochement quotidien fiabilisé sur réseaux de stations',
    imageSrc: '/src/assets/images/feature_energy_industrial_1796823628855.jpg',
    imageAlt: 'Station-service moderne supervisée par PetroCore',
  },
  {
    id: 'translogix',
    name: 'TransLogix',
    sector: 'operations',
    sectorLabel: 'Fret & Flotte',
    tagline: 'Dispatch corridors, lettres de voiture et entretien véhicules.',
    summary:
      'Pilotez vos corridors routiers du port jusqu’à la livraison finale avec jalons GPS, rentabilité carburant par kilomètre et coffre documentaire douanier.',
    deploymentScope: 'Transport · Logistique portuaire',
    accentTone: 'blue',
    iconName: 'truck',
    capabilities: [
      'Lettres de voiture électroniques, passages frontaliers et preuves de livraison',
      'Calcul de rentabilité par trajet (carburant, péages, frais route)',
      'Alertes préventives pneus, vidanges et visites techniques par châssis',
      'Portail client avec suivi automatisé des étapes d’acheminement',
    ],
    outcomeMetric: '+24 % d’utilisation flotte',
    outcomeContext: 'Rotation accélérée sur les corridors commerciaux ouest-africains',
    imageSrc: '/src/assets/images/feature_logistics_fleet_1796823626511.jpg',
    imageAlt: 'Corridor portuaire et conteneurs suivis avec TransLogix',
  },
  {
    id: 'impact360',
    name: 'Impact360',
    sector: 'institutions',
    sectorLabel: 'ONG & Impact',
    tagline: 'Budgets bailleurs, suivi-évaluation terrain et rapports d’audit.',
    summary:
      'Offrez aux ONG et fondations une visibilité complète de la collecte terrain jusqu’à la comptabilité multi-bailleurs conforme aux standards d’audit.',
    deploymentScope: 'ONG · Fondations · Agences',
    accentTone: 'orange',
    iconName: 'globe',
    capabilities: [
      'Enquêtes bénéficiaires mobiles hors ligne avec GPS et photos',
      'Lignes budgétaires multi-bailleurs avec contrôle du taux d’exécution',
      'Indicateurs cadres logiques suivis par région et cohorte',
      'Pistes d’audit en un clic et exports financiers formatés bailleurs',
    ],
    outcomeMetric: 'Audits bailleurs 3x plus rapides',
    outcomeContext: 'Réduction des cycles de reporting sur programmes multi-pays',
  },
  {
    id: 'immosphere',
    name: 'ImmoSphere',
    sector: 'institutions',
    sectorLabel: 'Immobilier & Gestion',
    tagline: 'Gestion locative, quittancement automatique et comptes propriétaires.',
    summary:
      'Administrez parcs résidentiels, immeubles commerciaux et ventes sur plan avec appels de loyers automatisés, tickets travaux et reversements transparents.',
    deploymentScope: 'Agences · Promoteurs · Foncières',
    accentTone: 'blue',
    iconName: 'building',
    capabilities: [
      'Appels de loyers mensuels automatisés, pénalités et quittances',
      'Suivi des incidents locataires affectés aux prestataires agréés',
      'Portail propriétaire avec décompte détaillé des charges et rendements',
      'Échéanciers VEFA et suivi des appels de fonds promoteurs',
    ],
    outcomeMetric: '97 % de loyers encaissés',
    outcomeContext: 'Atteint en 90 jours après automatisation des relances',
  },
];

const PILLARS_BY_LANG: Record<Language, CapabilityPillar[]> = {
  en: [
    {
      id: 'offline-sync',
      number: '01',
      title: 'Offline-First Operational Resilience',
      summary:
        'Branches, pharmacies, and field crews continue billing and logging inspections when fiber or 4G drops. Encrypted local queues synchronize cleanly the moment connectivity returns.',
      highlights: [
        'Conflict-free delta synchronization on low-bandwidth links',
        'Local thermal receipt printing and offline barcode scanning',
        'Automatic background integrity checks with zero lost transactions',
      ],
      metricLabel: 'Uptime Continuity',
      metricValue: '99.95%',
      imageCaption: 'TransLogix · Corridor Freight Synchronization',
      imageAlt: 'West African maritime freight corridor synced with TransLogix offline-ready nodes',
    },
    {
      id: 'payments-compliance',
      number: '02',
      title: 'Mobile Money & OHADA-Ready Finance',
      summary:
        'Built for how African commerce actually settles—reconciling Orange Money, MTN MoMo, Wave, bank transfers, and cash drawers directly into compliant accounting ledgers.',
      highlights: [
        'Native GNF, XOF, XAF, NGN, MAD, and USD multi-currency support',
        'Automated OHADA and local fiscal export formats',
        'Role-based approval workflows for disbursements and refunds',
      ],
      metricLabel: 'Settlement Reconciliation',
      metricValue: 'Real-Time',
      imageCaption: 'CommercePro & PharmaPro · Real-Time Mobile Money Settlement',
      imageAlt: 'Modern retail and pharmacy counter using CommercePro and PharmaPro settlement workflows',
    },
    {
      id: 'multi-site-control',
      number: '03',
      title: 'Unified Multi-Site Executive Governance',
      summary:
        'Whether supervising 12 service stations, 40 retail counters, or 8 regional campuses, executives inspect live margins, stock variances, and team SLAs from one command view.',
      highlights: [
        'Granular branch permissions and tamper-evident audit trails',
        'Automated anomaly alerts for stock shrinkage or cash variance',
        'Dedicated cloud hosting or hybrid on-premise deployment options',
      ],
      metricLabel: 'Deployment Speed',
      metricValue: '14 Days',
      imageCaption: 'PetroCore · Multi-Station Supervisory Control',
      imageAlt: 'Modern fuel distribution station connected to PetroCore multi-site telemetry',
    },
  ],
  fr: [
    {
      id: 'offline-sync',
      number: '01',
      title: 'Continuité hors ligne sur le terrain',
      summary:
        'Vos agences, officines et équipes terrain continuent de facturer et d’inspecter même lors de coupures fibre ou 4G. Les files chiffrées locales se synchronisent dès le retour du réseau.',
      highlights: [
        'Synchronisation différentielle sans conflit sur liaisons bas débit',
        'Impression thermique locale et lecture codes-barres hors connexion',
        'Contrôles automatiques d’intégrité sans aucune perte de transaction',
      ],
      metricLabel: 'Continuité de service',
      metricValue: '99,95 %',
      imageCaption: 'TransLogix · Synchronisation des corridors de fret',
      imageAlt: 'Corridor portuaire ouest-africain synchronisé via les nœuds hors ligne TransLogix',
    },
    {
      id: 'payments-compliance',
      number: '02',
      title: 'Mobile Money & comptabilité OHADA',
      summary:
        'Conçue pour les flux réels du commerce africain : rapprochement natif d’Orange Money, MTN MoMo, Wave, virements et espèces directement dans vos journaux comptables.',
      highlights: [
        'Support multi-devises natif GNF, XOF, XAF, NGN, MAD et USD',
        'Exports comptables automatisés au format OHADA et fiscalités locales',
        'Circuits de validation par rôle pour décaissements et avoirs',
      ],
      metricLabel: 'Rapprochement paiements',
      metricValue: 'Temps réel',
      imageCaption: 'CommercePro & PharmaPro · Encaissement Mobile Money temps réel',
      imageAlt: 'Comptoir commercial et pharmacie utilisant CommercePro et PharmaPro',
    },
    {
      id: 'multi-site-control',
      number: '03',
      title: 'Pilotage unifié des groupes multi-sites',
      summary:
        'Que vous dirigiez 12 stations-service, 40 caisses retail ou 8 campus, suivez vos marges, écarts de stock et SLA d’équipes depuis une console unique.',
      highlights: [
        'Droits granulaires par agence et journaux d’audit infalsifiables',
        'Alertes automatiques sur démarque, rupture ou écart de caisse',
        'Hébergement cloud dédié ou déploiement hybride sur site',
      ],
      metricLabel: 'Vitesse de déploiement',
      metricValue: '14 jours',
      imageCaption: 'PetroCore · Supervision centralisée multi-stations',
      imageAlt: 'Station-service moderne connectée au pilotage multi-sites PetroCore',
    },
  ],
};

const IMPACT_CASES_BY_LANG: Record<Language, ImpactCase[]> = {
  en: [
    {
      id: 'case-conakry-education',
      sector: 'Education',
      region: 'Conakry, Guinea',
      organization: 'Groupe Scolaire Horizon Plus',
      productUsed: 'SmartSchool ERP Guinée',
      metric: '94% On-Time Tuition Collection',
      quote:
        'Before SmartSchool ERP Guinée, tuition reconciliation across three campuses took two weeks every month. Automated Mobile Money receipts and parent reminders cut administrative delays by 70% within one semester.',
      authorName: 'Mamadou Diallo',
      authorRole: 'Director of Administration',
    },
    {
      id: 'case-abidjan-logistics',
      sector: 'Freight & Energy',
      region: 'Abidjan — Bamako Corridor',
      organization: 'Atlantique Fret & Distribution',
      productUsed: 'TransLogix & PetroCore',
      metric: '-22% Fuel & Transit Variance',
      quote:
        'Connecting our haulage dispatch in TransLogix with station fueling controls in PetroCore eliminated manual waybill errors and gave our finance team exact per-trip margins across 65 heavy trucks.',
      authorName: 'Awa Koné',
      authorRole: 'Chief Operations Officer',
    },
    {
      id: 'case-dakar-retail',
      sector: 'Retail & Pharmacy',
      region: 'Dakar, Senegal',
      organization: 'Réseau Pharmaceutique du Plateau',
      productUsed: 'PharmaPro',
      metric: '-64% Expiry Write-Offs',
      quote:
        'Automated batch expiry alerts and instant distributor restocking transformed our inventory turns. Our pharmacists spend time advising patients instead of auditing paper stock sheets.',
      authorName: 'Dr. Cheikh Ndiaye',
      authorRole: 'Managing Pharmacist',
    },
  ],
  fr: [
    {
      id: 'case-conakry-education',
      sector: 'Éducation',
      region: 'Conakry, Guinée',
      organization: 'Groupe Scolaire Horizon Plus',
      productUsed: 'SmartSchool ERP Guinée',
      metric: '94 % de frais perçus à l’échéance',
      quote:
        'Avant SmartSchool ERP Guinée, le rapprochement des scolarités sur trois campus prenait deux semaines par mois. Les reçus Mobile Money automatisés et relances parents ont réduit les délais administratifs de 70 % en un trimestre.',
      authorName: 'Mamadou Diallo',
      authorRole: 'Directeur Administratif',
    },
    {
      id: 'case-abidjan-logistics',
      sector: 'Fret & Énergie',
      region: 'Corridor Abidjan — Bamako',
      organization: 'Atlantique Fret & Distribution',
      productUsed: 'TransLogix & PetroCore',
      metric: '-22 % d’écarts carburant & transit',
      quote:
        'Relier l’exploitation routière dans TransLogix au contrôle carburant PetroCore a supprimé les erreurs de lettres de voiture et donné à la finance la marge exacte par trajet sur 65 poids lourds.',
      authorName: 'Awa Koné',
      authorRole: 'Directrice des Opérations',
    },
    {
      id: 'case-dakar-retail',
      sector: 'Commerce & Pharmacie',
      region: 'Dakar, Sénégal',
      organization: 'Réseau Pharmaceutique du Plateau',
      productUsed: 'PharmaPro',
      metric: '-64 % de pertes sur péremptions',
      quote:
        'Les alertes automatiques par lot et le réapprovisionnement direct ont transformé notre rotation de stock. Nos pharmaciens conseillent les patients au lieu de pointer des fiches papier.',
      authorName: 'Dr Cheikh Ndiaye',
      authorRole: 'Pharmacien Titulaire',
    },
  ],
};

export function getSectorFilters(lang: Language) {
  return SECTOR_FILTERS_BY_LANG[lang];
}

export function getProducts(lang: Language): ProductItem[] {
  return lang === 'fr' ? PRODUCTS_FR : PRODUCTS_EN;
}

export function getCapabilityPillars(lang: Language): CapabilityPillar[] {
  return PILLARS_BY_LANG[lang];
}

export function getImpactCases(lang: Language): ImpactCase[] {
  return IMPACT_CASES_BY_LANG[lang];
}

export const SECTOR_FILTERS = SECTOR_FILTERS_BY_LANG.en;
export const PRODUCTS = PRODUCTS_EN;
export const CAPABILITY_PILLARS = PILLARS_BY_LANG.en;
export const IMPACT_CASES = IMPACT_CASES_BY_LANG.en;
