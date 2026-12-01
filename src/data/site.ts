/**
 * Informations générales de la fondation.
 * Modifiez ici les textes, coordonnées et réseaux sociaux : ils sont repris sur tout le site.
 */
export const site = {
  name: 'Hatua Foundation',
  nameAlt: 'HATUA Foundation',
  status: 'Organisation à but non lucratif',
  founder: 'Sublime Koyi',

  // Notre histoire (page À propos). La dernière phrase est mise en avant.
  history: [
    'HATUA Foundation est née d’un parcours personnel. Comme beaucoup de jeunes, sa fondatrice, Sublime Koyi Saley, a dû faire très tôt des choix d’orientation, entourée de conseils bienveillants mais rarement de vraies questions sur ce qu’elle voulait devenir.',
    'De cette expérience, et de son engagement dans l’éducation et les initiatives socio-éducatives, est née une conviction : chacun mérite de découvrir toutes ses possibilités et d’être accompagné pour choisir son propre chemin.',
    'HATUA Foundation a été créée en 2026 pour donner corps à cette conviction, avec un seul moyen d’action : l’éducation, dans toute sa largeur, de l’école à la vie des communautés.',
    'Parce que chaque transformation commence par un pas.',
  ],

  // Mot de la fondatrice (page À propos)
  founderMessage: [
    'Je crois en une éducation qui ne se limite pas à transmettre des connaissances, mais qui aide chacun à comprendre qui il est, à faire des choix éclairés et à construire son avenir avec confiance.',
    'Je crois au pouvoir des opportunités, de l’accompagnement et des communautés qui choisissent d’investir dans leur jeunesse.',
    'Informer ne suffit pas. Il faut aider chacun à transformer ce qu’il apprend en décisions et en actions.',
  ],

  // Signature de la fondation et phrase qui la précise
  slogan: 'Chaque pas compte',
  tagline: 'L’éducation pour le développement',

  // Phrase courte (hero, pied de page, description SEO)
  shortMission:
    'Une organisation à but non lucratif au service du développement des personnes et des communautés, avec un seul moyen d’action : l’éducation.',

  // Texte officiel
  mission:
    'Accompagner le développement des personnes et des communautés par des programmes éducatifs conçus avec elles, menés sur le terrain et évalués avec rigueur.',

  // Vision, découpée en paragraphes
  vision: [
    'Une société où chaque personne, à chaque âge, se développe grâce à une éducation qui l’aide à se connaître, à choisir son chemin et à faire grandir sa communauté.',
    'Nous voulons voir grandir des enfants qui apprennent avec sens, des jeunes qui choisissent leur avenir en connaissance de cause, des adultes qui continuent de se former et des communautés qui deviennent actrices de leur propre développement.',
    'Pour nous, une personne éduquée n’est pas seulement une personne qui sait. C’est une personne capable de se connaître, de faire des choix, de vivre avec les autres et d’agir.',
  ],

  nameMeaning: {
    word: 'Hatua',
    language: 'swahili',
    meaning: 'pas, étape',
  },

  // Les quatre premiers pas de la signature, utilisés comme « marches » dans le hero
  steps: ['Apprendre', 'Comprendre', 'Choisir', 'Agir'],

  domains: ['Éducation', 'Orientation scolaire', 'Compétences et leadership', 'Développement communautaire', 'Recherche et impact'],
  domainsSentence:
    'Un seul moyen d’action, l’éducation, déployé en quatre pôles : School & Life, Skills & Leadership, Community et Research & Impact.',

  location: {
    city: 'Kinshasa',
    country: 'République démocratique du Congo',
    countryShort: 'RDC',
    countryCode: 'CD',
  },

  contact: {
    email: 'hatuafound@gmail.com',
    phoneDisplay: '+243 97 283 9605',
    phoneHref: 'tel:+243972839605',
    whatsappHref: 'https://wa.me/243972839605',
  },

  // Réseaux sociaux (un lien vide n'est pas affiché)
  social: {
    instagram: 'https://www.instagram.com/hatua.foundation/',
    linkedin: 'https://www.linkedin.com/company/hatua-found/',
  },

  // Formulaire de contact (Formspree). L'identifiant est public : il apparaît dans le code HTML de la page.
  // Peut être surchargé par la variable d'environnement PUBLIC_FORMSPREE_ID.
  form: {
    formspreeId: import.meta.env.PUBLIC_FORMSPREE_ID || 'xgaoewap',
    // Candidatures bénévoles : envoyées directement dans l'application ÉCHOS (Ressources humaines → Candidatures)
    volunteerApi: import.meta.env.PUBLIC_VOLUNTEER_API || 'https://echos.hatuafoundation.org/api/benevoles',
    // Messages (contact, rendez-vous, partenariat, don) : copie reçue dans ÉCHOS (Secrétariat → Messages du site)
    messagesApi: import.meta.env.PUBLIC_MESSAGES_API || 'https://echos.hatuafoundation.org/api/messages',
  },

  copyrightYear: 2026,
};

/** Construit un lien mailto avec objet et corps pré-remplis. */
export function mailto(subject: string, body = ''): string {
  const params = new URLSearchParams();
  params.set('subject', subject);
  if (body) params.set('body', body);
  // URLSearchParams encode les espaces en "+", que les clients mail n'interprètent pas toujours.
  return `mailto:${site.contact.email}?${params.toString().replace(/\+/g, '%20')}`;
}

/** Liste des réseaux sociaux renseignés. */
export const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: site.social.instagram },
  { id: 'linkedin', label: 'LinkedIn', href: site.social.linkedin },
].filter((s) => s.href);
