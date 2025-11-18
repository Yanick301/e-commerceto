export type Language = 'de' | 'fr' | 'en'

export const languages: { code: Language; name: string; flag: string }[] = [
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'en', name: 'English', flag: '🇬🇧' },
]

export const defaultLanguage: Language = 'de'

// Traductions complètes
export const translations = {
  de: {
    // Navigation
    nav: {
      home: 'STARTSEITE',
      categories: 'KATEGORIEN',
      about: 'ÜBER UNS',
      contact: 'KONTAKT',
    },
    // Header
    header: {
      cart: 'Warenkorb',
      login: 'Anmelden',
      signup: 'Registrieren',
      logout: 'Abmelden',
      welcome: 'Willkommen',
    },
    // Homepage
    home: {
      welcome: 'Willkommen bei EZCENTIALS',
      heroTitle: 'Luxus in Perfektion',
      heroSubtitle: 'Entdecken Sie unsere exklusive Auswahl an Premium-Bekleidung und Accessoires für alle, die Qualität, Stil und Authentizität schätzen.',
      discoverCollection: 'Unsere Kollektion entdecken',
      currentPromotions: 'Aktuelle Aktionen',
      exclusiveOffers: 'Exklusive Angebote — nur für kurze Zeit',
      products: 'Produkte',
      rating: 'Bewertung',
      premium: 'Premium',
      viewCollection: 'Kollektion ansehen',
      discover: 'Entdecken',
      readyToTransform: 'Bereit, Ihren Stil zu verändern?',
      joinCustomers: 'Schließen Sie sich Tausenden zufriedener Kunden an, die ihren Stil bei EZCENTIALS gefunden haben.',
      getStarted: 'Loslegen',
      backToHome: 'Zurück zur Startseite',
      allProducts: 'Alle Produkte',
      searchPlaceholder: 'Produkt suchen...',
      noProducts: 'Keine Produkte entsprechen Ihrer Suche.',
      reset: 'Zurücksetzen',
      collection: 'Kollektion',
    },
    // Categories
    categories: {
      homme: {
        title: 'Maskuline Eleganz',
        description: 'Unsere Herrenkollektionen verbinden Komfort, Langlebigkeit und zeitlosen Stil. Jedes Stück wird wegen seiner außergewöhnlichen Qualität und Verarbeitung ausgewählt.',
      },
      femme: {
        title: 'Feminine Raffinesse',
        description: 'Entdecken Sie unsere Damenkollektion, in der jede Kreation Raffinesse und Eleganz widerspiegelt. Von klassisch bis modern — finden Sie Ihren Stil.',
      },
      fitness: {
        title: 'Performance & Stil',
        description: 'Wenn Leistung auf Luxus trifft. Unsere Fitnessbekleidung und Accessoires vereinen fortschrittliche Technologie mit hochwertigem Design für Ihr Training.',
      },
      accessoires: {
        title: 'Feine Details',
        description: 'Accessoires vervollständigen jedes Outfit. Entdecken Sie Schmuck, Uhren, Taschen und mehr — sorgfältig ausgewählt.',
      },
    },
    // Product
    product: {
      notFound: 'Produkt nicht gefunden',
      backToCollection: 'Zurück zur Kollektion',
      reviews: 'Bewertungen',
      material: 'Matériau',
      size: 'Taille',
      color: 'Couleur',
      addToCart: 'IN DEN WARENKORB',
      addedToCart: 'Zum Warenkorb hinzugefügt!',
      freeShipping: 'Kostenloser Versand',
      freeShippingFrom: 'Ab 100€',
      freeReturn: 'Kostenfreie Rückgabe',
      freeReturnWithin: 'Innerhalb von 30 Tagen',
      warranty: '2 Jahre Garantie',
      warrantyFull: 'Vollständige Abdeckung',
      relatedProducts: 'Ähnliche Produkte',
      discoverAlso: 'Découvrez aussi',
      specialOffer: 'Offre spéciale active',
    },
    // Cart
    cart: {
      title: 'Warenkorb',
      empty: 'Ihr Warenkorb ist leer',
      continueShopping: 'Weiter einkaufen',
      subtotal: 'Zwischensumme',
      shipping: 'Versand',
      total: 'Gesamt',
      checkout: 'Zur Kasse',
      remove: 'Entfernen',
    },
    // Footer
    footer: {
      description: 'EZCENTIALS - Ihr Ziel für Premium-Luxus. Exklusive Kollektionen für jeden Stil.',
      quickLinks: 'Schnellzugriff',
      categories: 'Kategorien',
      customerService: 'Kundenservice',
      contact: 'Kontakt',
      about: 'Über uns',
      shipping: 'Versand',
      returns: 'Rückgaben',
      faq: 'FAQ',
      followUs: 'Folgen Sie uns',
      newsletter: 'Newsletter',
      subscribe: 'Abonnieren',
      emailPlaceholder: 'Ihre E-Mail-Adresse',
      copyright: 'Alle Rechte vorbehalten',
    },
    // Common
    common: {
      loading: 'Laden...',
      error: 'Fehler',
      success: 'Erfolg',
      save: 'Speichern',
      cancel: 'Abbrechen',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      close: 'Schließen',
      next: 'Weiter',
      previous: 'Zurück',
      search: 'Suchen',
      filter: 'Filter',
      sort: 'Sortieren',
      price: 'Preis',
      name: 'Name',
      newest: 'Neueste',
      oldest: 'Älteste',
      lowToHigh: 'Preis: Niedrig zu Hoch',
      highToLow: 'Preis: Hoch zu Niedrig',
    },
  },
  fr: {
    nav: {
      home: 'ACCUEIL',
      categories: 'CATÉGORIES',
      about: 'À PROPOS',
      contact: 'CONTACT',
    },
    header: {
      cart: 'Panier',
      login: 'Connexion',
      signup: 'Inscription',
      logout: 'Déconnexion',
      welcome: 'Bienvenue',
    },
    home: {
      welcome: 'Bienvenue chez EZCENTIALS',
      heroTitle: 'Luxe en Perfection',
      heroSubtitle: 'Découvrez notre sélection exclusive de vêtements et accessoires premium pour ceux qui apprécient la qualité, le style et l\'authenticité.',
      discoverCollection: 'Découvrir notre collection',
      currentPromotions: 'Promotions en cours',
      exclusiveOffers: 'Offres exclusives — pour un temps limité',
      products: 'Produits',
      rating: 'Note',
      premium: 'Premium',
      viewCollection: 'Voir la collection',
      discover: 'Découvrir',
      readyToTransform: 'Prêt à transformer votre style ?',
      joinCustomers: 'Rejoignez des milliers de clients satisfaits qui ont trouvé leur style chez EZCENTIALS.',
      getStarted: 'Commencer',
      backToHome: 'Retour à l\'accueil',
      allProducts: 'Tous les produits',
      searchPlaceholder: 'Rechercher un produit...',
      noProducts: 'Aucun produit ne correspond à votre recherche.',
      reset: 'Réinitialiser',
      collection: 'Collection',
    },
    categories: {
      homme: {
        title: 'Élégance Masculine',
        description: 'Nos collections pour hommes allient confort, durabilité et style intemporel. Chaque pièce est sélectionnée pour sa qualité exceptionnelle et son savoir-faire.',
      },
      femme: {
        title: 'Raffinement Féminin',
        description: 'Découvrez notre collection pour femmes, où chaque création reflète raffinement et élégance. Du classique au moderne — trouvez votre style.',
      },
      fitness: {
        title: 'Performance & Style',
        description: 'Quand la performance rencontre le luxe. Nos vêtements et accessoires de fitness allient technologie avancée et design haut de gamme pour votre entraînement.',
      },
      accessoires: {
        title: 'Détails Fins',
        description: 'Les accessoires complètent chaque tenue. Découvrez bijoux, montres, sacs et plus encore — soigneusement sélectionnés.',
      },
    },
    product: {
      notFound: 'Produit introuvable',
      backToCollection: 'Retour à la collection',
      reviews: 'Avis',
      material: 'Matériau',
      size: 'Taille',
      color: 'Couleur',
      addToCart: 'AJOUTER AU PANIER',
      addedToCart: 'Ajouté au panier !',
      freeShipping: 'Livraison gratuite',
      freeShippingFrom: 'À partir de 100€',
      freeReturn: 'Retour gratuit',
      freeReturnWithin: 'Sous 30 jours',
      warranty: 'Garantie 2 ans',
      warrantyFull: 'Couverture complète',
      relatedProducts: 'Produits similaires',
      discoverAlso: 'Découvrez aussi',
      specialOffer: 'Offre spéciale active',
    },
    cart: {
      title: 'Panier',
      empty: 'Votre panier est vide',
      continueShopping: 'Continuer les achats',
      subtotal: 'Sous-total',
      shipping: 'Livraison',
      total: 'Total',
      checkout: 'Commander',
      remove: 'Retirer',
    },
    footer: {
      description: 'EZCENTIALS - Votre destination pour le luxe premium. Collections exclusives pour tous les styles.',
      quickLinks: 'Liens rapides',
      categories: 'Catégories',
      customerService: 'Service client',
      contact: 'Contact',
      about: 'À propos',
      shipping: 'Livraison',
      returns: 'Retours',
      faq: 'FAQ',
      followUs: 'Suivez-nous',
      newsletter: 'Newsletter',
      subscribe: 'S\'abonner',
      emailPlaceholder: 'Votre adresse e-mail',
      copyright: 'Tous droits réservés',
    },
    common: {
      loading: 'Chargement...',
      error: 'Erreur',
      success: 'Succès',
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      close: 'Fermer',
      next: 'Suivant',
      previous: 'Précédent',
      search: 'Rechercher',
      filter: 'Filtrer',
      sort: 'Trier',
      price: 'Prix',
      name: 'Nom',
      newest: 'Plus récent',
      oldest: 'Plus ancien',
      lowToHigh: 'Prix : Croissant',
      highToLow: 'Prix : Décroissant',
    },
  },
  en: {
    nav: {
      home: 'HOME',
      categories: 'CATEGORIES',
      about: 'ABOUT',
      contact: 'CONTACT',
    },
    header: {
      cart: 'Cart',
      login: 'Login',
      signup: 'Sign Up',
      logout: 'Logout',
      welcome: 'Welcome',
    },
    home: {
      welcome: 'Welcome to EZCENTIALS',
      heroTitle: 'Luxury in Perfection',
      heroSubtitle: 'Discover our exclusive selection of premium clothing and accessories for those who appreciate quality, style, and authenticity.',
      discoverCollection: 'Discover our collection',
      currentPromotions: 'Current Promotions',
      exclusiveOffers: 'Exclusive offers — for a limited time',
      products: 'Products',
      rating: 'Rating',
      premium: 'Premium',
      viewCollection: 'View collection',
      discover: 'Discover',
      readyToTransform: 'Ready to transform your style?',
      joinCustomers: 'Join thousands of satisfied customers who found their style at EZCENTIALS.',
      getStarted: 'Get Started',
      backToHome: 'Back to home',
      allProducts: 'All products',
      searchPlaceholder: 'Search for a product...',
      noProducts: 'No products match your search.',
      reset: 'Reset',
      collection: 'Collection',
    },
    categories: {
      homme: {
        title: 'Masculine Elegance',
        description: 'Our men\'s collections combine comfort, durability, and timeless style. Each piece is selected for its exceptional quality and craftsmanship.',
      },
      femme: {
        title: 'Feminine Refinement',
        description: 'Discover our women\'s collection, where every creation reflects refinement and elegance. From classic to modern — find your style.',
      },
      fitness: {
        title: 'Performance & Style',
        description: 'When performance meets luxury. Our fitness clothing and accessories combine advanced technology with high-end design for your workout.',
      },
      accessoires: {
        title: 'Fine Details',
        description: 'Accessories complete every outfit. Discover jewelry, watches, bags, and more — carefully selected.',
      },
    },
    product: {
      notFound: 'Product not found',
      backToCollection: 'Back to collection',
      reviews: 'Reviews',
      material: 'Material',
      size: 'Size',
      color: 'Color',
      addToCart: 'ADD TO CART',
      addedToCart: 'Added to cart!',
      freeShipping: 'Free shipping',
      freeShippingFrom: 'From €100',
      freeReturn: 'Free return',
      freeReturnWithin: 'Within 30 days',
      warranty: '2 Year Warranty',
      warrantyFull: 'Full coverage',
      relatedProducts: 'Related products',
      discoverAlso: 'Discover also',
      specialOffer: 'Special offer active',
    },
    cart: {
      title: 'Cart',
      empty: 'Your cart is empty',
      continueShopping: 'Continue shopping',
      subtotal: 'Subtotal',
      shipping: 'Shipping',
      total: 'Total',
      checkout: 'Checkout',
      remove: 'Remove',
    },
    footer: {
      description: 'EZCENTIALS - Your destination for premium luxury. Exclusive collections for every style.',
      quickLinks: 'Quick Links',
      categories: 'Categories',
      customerService: 'Customer Service',
      contact: 'Contact',
      about: 'About',
      shipping: 'Shipping',
      returns: 'Returns',
      faq: 'FAQ',
      followUs: 'Follow us',
      newsletter: 'Newsletter',
      subscribe: 'Subscribe',
      emailPlaceholder: 'Your email address',
      copyright: 'All rights reserved',
    },
    common: {
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      close: 'Close',
      next: 'Next',
      previous: 'Previous',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort',
      price: 'Price',
      name: 'Name',
      newest: 'Newest',
      oldest: 'Oldest',
      lowToHigh: 'Price: Low to High',
      highToLow: 'Price: High to Low',
    },
  },
} as const

export function getTranslation(lang: Language) {
  return translations[lang]
}

export function t(lang: Language, key: string): string {
  const keys = key.split('.')
  let value: any = translations[lang]
  
  for (const k of keys) {
    value = value?.[k]
    if (value === undefined) {
      // Fallback to German if translation missing
      value = translations[defaultLanguage]
      for (const k2 of keys) {
        value = value?.[k2]
      }
      break
    }
  }
  
  return typeof value === 'string' ? value : key
}

