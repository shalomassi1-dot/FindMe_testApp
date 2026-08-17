import { Provider, Review, Mission, Transaction, ChatMessage, Conversation, ClientJobRequest } from '../types';

export const INITIAL_PROVIDERS: Provider[] = [
  {
    id: 'mamadou-kone',
    name: 'Mamadou Koné',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    title: 'Plombier Sanitaire Expert',
    category: 'Plomberie',
    rating: 4.9,
    reviewCount: 48,
    location: 'Abidjan, Cocody',
    distance: '1.2 km',
    verified: true,
    diplomaVerified: true,
    experienceYears: 8,
    availability: 'Immédiate',
    languages: ['Français', 'Dioula'],
    bio: 'Artisan passionné et rigoureux, je suis spécialisé dans les installations sanitaires complexes et le dépannage d’urgence. Fort de mes 8 années d’expérience sur divers chantiers à Abidjan, je garantis un travail propre, durable et conforme aux normes de sécurité. Mon objectif : votre tranquillité d’esprit.',
    hourlyRate: 8500,
    skills: ['Dépannage d’urgence', 'Tuyauterie cuivre & PER', 'Chauffe-eau', 'Salle de bain'],
    portfolio: [
      {
        id: 'p1',
        title: 'Remplacement évier & siphon design',
        image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'p2',
        title: 'Installation réseau cuivre chaufferie',
        image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'p3',
        title: 'Douche à l’italienne moderne',
        image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'p4',
        title: 'Chauffe-eau haute pression',
        image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'koffi-nguessan',
    name: "Koffi N'Guessan",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    title: 'Électricien Expert',
    category: 'Électricité',
    rating: 4.8,
    reviewCount: 24,
    location: 'Abidjan, Marcory',
    distance: 'à 2.5 km',
    verified: true,
    diplomaVerified: true,
    experienceYears: 6,
    availability: 'Disponible demain',
    languages: ['Français', 'Baoulé'],
    bio: 'Technicien électricien certifié avec 6 ans d’expérience. Spécialiste en tableaux électriques, remise aux normes, domotique et dépannages d’urgence.',
    hourlyRate: 7500,
    skills: ['Dépannage', 'Installation', 'Mise aux normes'],
    portfolio: [
      {
        id: 'p5',
        title: 'Tableau électrique neuf',
        image: 'https://images.unsplash.com/photo-1558384666-417163013898?w=600&auto=format&fit=crop&q=80'
      },
      {
        id: 'p6',
        title: 'Éclairage LED encastré',
        image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'awa-diop',
    name: 'Awa Diop',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    title: 'Électricienne Qualifiée',
    category: 'Électricité',
    rating: 4.9,
    reviewCount: 42,
    location: 'Abidjan, Deux Plateaux',
    distance: 'à 3.8 km',
    verified: true,
    diplomaVerified: true,
    experienceYears: 5,
    availability: 'Aujourd’hui',
    languages: ['Français', 'Wolof', 'Anglais'],
    bio: 'Électricienne diplômée d’État. J’interviens avec rigueur pour les installations résidentielles et tertiaires. Diagnostic précis et devis transparent.',
    hourlyRate: 8000,
    skills: ['Mise aux normes', 'Rénovation', 'Câblage'],
    portfolio: [
      {
        id: 'p7',
        title: 'Rénovation complète d’appartement',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&auto=format&fit=crop&q=80'
      }
    ]
  },
  {
    id: 'marie-laurent',
    name: 'Marie L.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    title: 'Prestataire Ménage & Peinture',
    category: 'Ménage',
    rating: 4.9,
    reviewCount: 24,
    location: 'Paris 15e',
    distance: 'à 1.5 km',
    verified: true,
    diplomaVerified: true,
    experienceYears: 4,
    availability: 'Disponible',
    languages: ['Français', 'Anglais'],
    bio: 'Professionnelle méticuleuse pour l’entretien de votre intérieur et vos travaux de rénovation légère. Ponctuelle et de confiance.',
    hourlyRate: 25,
    skills: ['Nettoyage approfondi', 'Peinture', 'Organisation'],
    portfolio: []
  }
];

export const CATEGORIES = [
  { id: 'Plomberie', name: 'Plomberie', icon: 'Wrench', count: '128 pros' },
  { id: 'Ménage', name: 'Ménage', icon: 'Sparkles', count: '94 pros' },
  { id: 'Garde d\'enfants', name: 'Garde d\'enfants', icon: 'Smile', count: '65 pros' },
  { id: 'Cours', name: 'Cours', icon: 'GraduationCap', count: '48 pros' },
  { id: 'Électricité', name: 'Électricité', icon: 'Zap', count: '82 pros' },
  { id: 'Peinture', name: 'Peinture', icon: 'Paintbrush', count: '51 pros' },
  { id: 'Bricolage', name: 'Bricolage', icon: 'Hammer', count: '73 pros' },
  { id: 'Climatisation', name: 'Climatisation', icon: 'Wind', count: '39 pros' },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    authorName: 'Julien D.',
    initials: 'JD',
    timeAgo: 'Il y a 2 jours',
    rating: 5,
    comment: 'Excellent service ! Arrivé exactement à l’heure et a réparé la fuite de plomberie avec une grande efficacité. Travail très soigné et professionnel. Je recommande vivement !',
    categoryTag: 'Réparation Plomberie'
  },
  {
    id: 'rev-2',
    authorName: 'Sarah K.',
    authorAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    timeAgo: 'Il y a 1 semaine',
    rating: 4,
    comment: 'Très bon travail sur le câblage électrique. Un peu plus cher que ce que j’avais prévu, mais la qualité du travail est irréprochable. Communication très fluide tout au long.',
    categoryTag: 'Travaux Électriques'
  },
  {
    id: 'rev-3',
    authorName: 'Marcus T.',
    initials: 'MT',
    timeAgo: 'Il y a 3 semaines',
    rating: 5,
    comment: 'Absolument brillant. Rapide, aimable et s’est assuré que tout était propre et parfaitement fonctionnel avant de partir. Vraiment au top !',
    categoryTag: 'Aménagement'
  },
  {
    id: 'rev-4',
    authorName: 'Aïcha Diallo',
    authorAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&auto=format&fit=crop&q=80',
    timeAgo: 'Il y a 1 mois',
    rating: 5,
    comment: 'Mamadou a installé notre nouveau chauffe-eau en moins de 3 heures. Aucune trace laissée, explication claire du fonctionnement. Merci encore !',
    categoryTag: 'Installation Sanitaire'
  }
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'm1',
    senderId: 'provider',
    text: 'Bonjour Madame Diop, je suis disponible demain à 14h pour réparer la fuite sous l’évier.',
    timestamp: '10:42'
  },
  {
    id: 'm2',
    senderId: 'user',
    text: 'Bonjour Mamadou, c’est parfait. Voici une photo de la situation actuelle pour vous donner une idée.',
    timestamp: '10:45'
  },
  {
    id: 'm3',
    senderId: 'user',
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=600&auto=format&fit=crop&q=80',
    timestamp: '10:46'
  },
  {
    id: 'm4',
    senderId: 'provider',
    attachment: {
      name: 'Devis_Plomberie.pdf',
      size: '1.2 MB',
      type: 'Document'
    },
    timestamp: '11:15'
  },
  {
    id: 'm5',
    senderId: 'provider',
    text: 'Mission acceptée - Mamadou a accepté votre demande de mission.',
    timestamp: '11:16',
    isStatusBanner: true
  }
];

export const INITIAL_CURRENT_MISSION: Mission = {
  id: 'mission-lavabo-1',
  title: 'Réparation fuite lavabo',
  description: 'Intervention nécessaire sur la tuyauterie sous le lavabo de la salle de bain. Fuite constante depuis 2 jours.',
  status: 'en_cours',
  price: 120,
  currency: 'EUR',
  dateStr: 'Jeu 24 Oct, 14:00',
  location: 'Paris 15e',
  client: {
    name: 'Marie L.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 12,
    phone: '+33 6 12 34 56 78'
  },
  category: 'Plomberie',
  progressPercent: 65
};

export const INITIAL_PENDING_MISSIONS: { title: string; location: string; price: string; status: string }[] = [
  {
    title: 'Montage meuble TV',
    location: 'Paris 15e',
    price: '45 €',
    status: 'En attente'
  },
  {
    title: 'Peinture chambre',
    location: 'Boulogne-Billancourt',
    price: '120 €',
    status: 'En attente'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Réparation Plomberie',
    dateStr: '10 Nov 2023 • Yopougon',
    amount: 15000,
    type: 'earning',
    status: 'Payé',
    icon: 'plumbing'
  },
  {
    id: 'tx-2',
    title: 'Installation Électrique',
    dateStr: '08 Nov 2023 • Cocody',
    amount: 25000,
    type: 'earning',
    status: 'En attente',
    icon: 'electric'
  },
  {
    id: 'tx-3',
    title: 'Virement vers Orange Money',
    dateStr: '05 Nov 2023 • Retrait',
    amount: -40000,
    type: 'withdrawal',
    status: 'Effectué',
    icon: 'withdraw'
  },
  {
    id: 'tx-4',
    title: 'Rénovation Salle d’eau',
    dateStr: '01 Nov 2023 • Plateau',
    amount: 45000,
    type: 'earning',
    status: 'Payé',
    icon: 'plumbing'
  }
];

export const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-mamadou',
    provider: INITIAL_PROVIDERS[0],
    lastMessage: 'Mission acceptée - Mamadou a accepté votre demande de mission.',
    lastMessageTime: '11:16',
    unreadCount: 0,
    messages: INITIAL_CHAT_MESSAGES
  },
  {
    id: 'conv-koffi',
    provider: INITIAL_PROVIDERS[1],
    lastMessage: 'Je peux passer voir le tableau électrique vers 16h si vous êtes disponible.',
    lastMessageTime: 'Hier',
    unreadCount: 1,
    messages: [
      {
        id: 'k1',
        senderId: 'user',
        text: 'Bonjour Koffi, j’ai des coupures intempestives sur mon disjoncteur principal.',
        timestamp: '14:20'
      },
      {
        id: 'k2',
        senderId: 'provider',
        text: 'Bonjour ! C’est probablement une surcharge ou un court-circuit sur un circuit secondaire.',
        timestamp: '14:25'
      },
      {
        id: 'k3',
        senderId: 'provider',
        text: 'Je peux passer voir le tableau électrique vers 16h si vous êtes disponible.',
        timestamp: '14:26'
      }
    ]
  },
  {
    id: 'conv-awa',
    provider: INITIAL_PROVIDERS[2],
    lastMessage: 'Le devis pour la rénovation de l’appartement est prêt !',
    lastMessageTime: 'Mar',
    unreadCount: 0,
    messages: [
      {
        id: 'a1',
        senderId: 'provider',
        text: 'Bonjour ! Avez-vous les plans ou photos des pièces à rééquiper ?',
        timestamp: '09:10'
      },
      {
        id: 'a2',
        senderId: 'user',
        text: 'Oui bien sûr, c’est un 3 pièces de 75m2.',
        timestamp: '09:30'
      },
      {
        id: 'a3',
        senderId: 'provider',
        text: 'Le devis pour la rénovation de l’appartement est prêt !',
        timestamp: '11:00'
      }
    ]
  }
];

export const INITIAL_CLIENT_JOBS: ClientJobRequest[] = [
  {
    id: 'job-1',
    title: 'Réparation fuite lavabo salle de bain',
    description: 'Intervention nécessaire sur la tuyauterie sous le lavabo. Fuite persistante au niveau du joint.',
    payType: 'fixed',
    budget: '15 000 FCFA',
    duration: '1 jour',
    timing: 'Dès que possible',
    location: 'Abidjan, Cocody Riviera 2',
    status: 'En cours',
    proposalsCount: 3,
    createdAt: 'Hier à 10:30'
  },
  {
    id: 'job-2',
    title: 'Installation 3 luminaires et prises de courant',
    description: 'Pose de spots LED encastrés dans le salon et ajout de deux prises murales.',
    payType: 'fixed',
    budget: '25 000 FCFA',
    duration: '2 jours',
    timing: 'Dans la semaine',
    location: 'Abidjan, Marcory Zone 4',
    status: 'Devis reçu',
    proposalsCount: 2,
    createdAt: 'Il y a 3 jours'
  }
];

export const MOCK_PROVIDERS = INITIAL_PROVIDERS;

