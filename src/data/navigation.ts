/** Pages du menu principal et du pied de page (les libellés sont dans src/i18n/ui.ts, les adresses dans src/i18n/index.ts). */
import type { RouteKey } from '../i18n';
import type { UiKey } from '../i18n/ui';

/** icon : icône du menu ; color : couleur de la charte associée à la rubrique (terre, hibiscus, baobab, miel, bleu). */
export const mainNav: { key: RouteKey; label: UiKey; icon: string; color: string }[] = [
  { key: 'home', label: 'nav.home', icon: 'home', color: 'terre' },
  { key: 'about', label: 'nav.about', icon: 'heart', color: 'hibiscus' },
  { key: 'poles', label: 'nav.poles', icon: 'compass', color: 'baobab' },
  { key: 'projects', label: 'nav.projects', icon: 'target', color: 'miel' },
  { key: 'articles', label: 'nav.articles', icon: 'book', color: 'bleu' },
  { key: 'engage', label: 'nav.engage', icon: 'handshake', color: 'hibiscus' },
  { key: 'contact', label: 'nav.contact', icon: 'mail', color: 'baobab' },
];

/** Pied de page : le menu principal, avec la page Équipe en plus (le menu du haut n'a plus de place). */
export const footerNav: typeof mainNav = [
  ...mainNav.slice(0, 2),
  { key: 'team', label: 'nav.team', icon: 'users', color: 'miel' },
  ...mainNav.slice(2),
];

/**
 * Menu du haut (ordinateur et téléphone) : « À propos » ouvre un sous-menu (Équipe, Nos pôles).
 * Contact et S'engager n'y sont plus : Contact est dans le pied de page, S'engager dans « Nous soutenir ».
 */
export const headerNav: { key: RouteKey; label: UiKey; icon: string; color: string; children?: { key: RouteKey; label: UiKey }[] }[] = [
  { key: 'home', label: 'nav.home', icon: 'home', color: 'terre' },
  {
    key: 'about', label: 'nav.about', icon: 'heart', color: 'hibiscus',
    children: [
      { key: 'team', label: 'nav.team' },
      { key: 'poles', label: 'nav.poles' },
    ],
  },
  { key: 'projects', label: 'nav.projects', icon: 'target', color: 'miel' },
  { key: 'articles', label: 'nav.articles', icon: 'book', color: 'bleu' },
];

/** Sous-menu de « Nous soutenir ». */
export const supportMenu: { key: RouteKey; label: UiKey }[] = [
  { key: 'engageDonate', label: 'support.donate' },
  { key: 'engageVolunteer', label: 'support.volunteer' },
  { key: 'engagePartner', label: 'support.partner' },
];
