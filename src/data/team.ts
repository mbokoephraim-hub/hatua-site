/**
 * Équipe affichée sur la page « Équipe » (/equipe, /en/team).
 * Pour ajouter une personne : déposez sa photo (4:5, ~560×700) dans public/images/equipe/ et ajoutez une ligne ici.
 * Les rôles sont donnés en français et en anglais.
 */
import type { Lang } from '../i18n';

export interface Member {
  name: string;
  role: Record<Lang, string>;
  photo: string;
  alt: Record<Lang, string>;
}

export const coordinator: Member = {
  name: 'Gustave Kakala',
  role: { fr: 'Coordonnateur ÉCHOS', en: 'ÉCHOS Coordinator' },
  photo: '/images/equipe/gustave-kakala.webp',
  alt: { fr: 'Gustave Kakala, coordonnateur ÉCHOS, en tee-shirt vert HATUA Foundation', en: 'Gustave Kakala, ÉCHOS Coordinator, in a green HATUA Foundation T-shirt' },
};

const facilitator = (fr: string, en: string) => ({ fr, en });

export const facilitators: Member[] = [
  { name: 'Lumière Masengo', role: facilitator('Facilitatrice', 'Facilitator'), photo: '/images/equipe/lumiere-masengo.webp', alt: { fr: 'Lumière Masengo, facilitatrice, en tee-shirt vert HATUA Foundation', en: 'Lumière Masengo, facilitator, in a green HATUA Foundation T-shirt' } },
  { name: 'Naomie Mudji', role: facilitator('Facilitatrice', 'Facilitator'), photo: '/images/equipe/naomie-mudji.webp', alt: { fr: 'Naomie Mudji, facilitatrice, en tee-shirt vert HATUA Foundation', en: 'Naomie Mudji, facilitator, in a green HATUA Foundation T-shirt' } },
  { name: 'Merdi Koyi', role: facilitator('Facilitateur', 'Facilitator'), photo: '/images/equipe/merdi-koyi.webp', alt: { fr: 'Merdi Koyi, facilitateur, en tee-shirt vert HATUA Foundation', en: 'Merdi Koyi, facilitator, in a green HATUA Foundation T-shirt' } },
  { name: 'Keren Mbiye', role: facilitator('Facilitatrice', 'Facilitator'), photo: '/images/equipe/keren-mbiye.webp', alt: { fr: 'Keren Mbiye, facilitatrice, en tee-shirt vert HATUA Foundation', en: 'Keren Mbiye, facilitator, in a green HATUA Foundation T-shirt' } },
  { name: 'Theo Kadima', role: facilitator('Facilitateur', 'Facilitator'), photo: '/images/equipe/theo-kadima.webp', alt: { fr: 'Theo Kadima, facilitateur, en tee-shirt vert HATUA Foundation', en: 'Theo Kadima, facilitator, in a green HATUA Foundation T-shirt' } },
];
