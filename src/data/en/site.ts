/**
 * English version of the general information (see src/data/site.ts for the French source).
 * Contact details, social links and form settings are shared with the French version.
 */
import { site as fr } from '../site';

export const site = {
  ...fr,
  status: 'Non-profit organisation',

  history: [
    'HATUA Foundation was born from a personal journey. Like many young people, its founder, Sublime Koyi Saley, had to make orientation choices very early, surrounded by well-meaning advice but rarely by real questions about what she wanted to become.',
    'From this experience, and from her commitment to education and socio-educational initiatives, came a conviction: everyone deserves to discover all their possibilities and to be supported in choosing their own path.',
    'HATUA Foundation was created in 2026 to give shape to this conviction, with a single means of action: education, in its full breadth, from school to community life.',
    'Because every transformation begins with a step.',
  ],

  founderMessage: [
    'I believe in an education that does not stop at passing on knowledge, but helps each person understand who they are, make informed choices and build their future with confidence.',
    'I believe in the power of opportunities, of support, and of communities that choose to invest in their young people.',
    'Informing is not enough. We must help everyone turn what they learn into decisions and actions.',
  ],

  slogan: 'Every step counts',
  tagline: 'Education for development',

  shortMission:
    'A non-profit organisation dedicated to the development of people and communities, with a single means of action: education.',

  mission:
    'To support the development of people and communities through educational programmes designed with them, carried out in the field and rigorously evaluated.',

  vision: [
    'A society where every person, at every age, develops through an education that helps them know themselves, choose their path and help their community grow.',
    'We want to see children who learn with meaning, young people who choose their future knowingly, adults who keep training, and communities that become actors of their own development.',
    'For us, an educated person is not only someone who knows. It is someone capable of knowing themselves, making choices, living with others and taking action.',
  ],

  nameMeaning: {
    word: 'Hatua',
    language: 'Swahili',
    meaning: 'step',
  },

  steps: ['Learn', 'Understand', 'Choose', 'Act'],

  domains: ['Education', 'School orientation', 'Skills and leadership', 'Community development', 'Research and impact'],
  domainsSentence:
    'A single means of action, education, deployed through four areas: School & Life, Skills & Leadership, Community and Research & Impact.',

  location: {
    ...fr.location,
    country: 'Democratic Republic of the Congo',
    countryShort: 'DRC',
  },
};
