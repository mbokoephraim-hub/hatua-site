/**
 * Questionnaire « De Kinshasa aux études à l'étranger » : source unique de vérité.
 * Utilisé par la page /enquete/, le script Google (operations/google-apps-script.gs)
 * et le tableau de suivi (operations/suivi-collecte.xlsx). Ne modifiez les questions qu'ici,
 * puis relancez : node operations/generer.mjs
 * type : radio = 1 réponse · check = plusieurs (max = plafond) · text = réponse libre
 * other : option qui ouvre un champ « précisez » · exclusive : options qui annulent les autres
 */
export const ENQUETE = {
  title: 'De Kinshasa aux études à l’étranger',
  sections: [
    { id: 'A', title: 'Ton profil', sub: 'Qui es-tu aujourd’hui ?' },
    { id: 'B', title: 'Ton parcours à Kinshasa', sub: 'Les humanités avant le départ' },
    { id: 'C', title: 'Le choix du départ', sub: 'Pourquoi tu es parti(e), et pour étudier quoi' },
    { id: 'D', title: 'Le niveau et la langue', sub: 'Le passage de l’école kinoise à l’enseignement supérieur' },
    { id: 'E', title: 'L’adaptation et le bien-être', sub: 'Ce que tu as vécu en arrivant' },
    { id: 'F', title: 'Ton parcours d’études', sub: 'Réussites, réorientations et interruptions' },
    { id: 'G', title: 'Stages et emploi', sub: 'L’entrée dans la vie professionnelle' },
    { id: 'H', title: 'Ton regard aujourd’hui', sub: 'Ce que ton expérience peut apprendre aux plus jeunes' },
  ],
  questions: [
    { n: 1, s: 'A', label: 'Tu es :', type: 'radio', short: 'Genre', options: ['Une femme', 'Un homme', 'Je préfère ne pas répondre'] },
    { n: 2, s: 'A', label: 'Quel âge as-tu ?', type: 'radio', short: 'Âge', options: ['17 à 19 ans', '20 à 22 ans', '23 à 25 ans', '26 à 29 ans', '30 ans et plus'] },
    { n: 3, s: 'A', label: 'Dans quel pays étudies-tu ou as-tu étudié ?', type: 'radio', short: 'Pays', other: 'Autre pays', options: ['France', 'Belgique', 'Suisse', 'Allemagne', 'Royaume-Uni', 'Canada', 'États-Unis', 'Maroc', 'Algérie', 'Tunisie', 'Afrique du Sud', 'Autre pays'] },
    { n: 4, s: 'A', label: 'En quelle année as-tu quitté la RDC pour tes études ?', type: 'radio', short: 'Année de départ', options: ['Avant 2018', '2018 à 2020', '2021 à 2023', '2024 ou après'] },
    { n: 5, s: 'A', label: 'Quelle est ta situation aujourd’hui ?', type: 'radio', short: 'Situation', other: 'Autre', options: ['Je suis encore en études', 'Diplômé(e), je travaille', 'Diplômé(e), je cherche un emploi', 'J’ai interrompu mes études', 'Je suis rentré(e) en RDC', 'Autre'] },
    { n: 6, s: 'A', label: 'Quel est le niveau d’études le plus élevé que tu as atteint (ou que tu prépares) ?', type: 'radio', short: 'Niveau d’études', options: ['Année de langue ou préparatoire', 'Bac+1 ou Bac+2', 'Licence ou Bachelor (Bac+3)', 'Master (Bac+5)', 'Doctorat', 'Formation professionnelle ou BTS'] },
    { n: 7, s: 'B', label: 'Dans quel type d’école as-tu terminé tes humanités ?', type: 'radio', short: 'Type d’école', options: ['École publique (officielle)', 'École conventionnée catholique', 'École conventionnée protestante', 'Autre école conventionnée', 'École privée congolaise', 'École étrangère (française, belge…)'] },
    { n: 8, s: 'B', label: 'Quelle section as-tu suivie aux humanités ?', type: 'radio', short: 'Section humanités', other: 'Autre', options: ['Scientifique (math-physique, chimie-biologie)', 'Littéraire (latin-philo)', 'Commerciale et gestion', 'Pédagogie générale', 'Technique (électricité, mécanique, construction…)', 'Sociale', 'Autre'] },
    { n: 9, s: 'B', label: 'Quel pourcentage as-tu obtenu à l’Examen d’État ?', type: 'radio', short: 'Examen d’État', options: ['Moins de 60 %', '60 à 69 %', '70 à 79 %', '80 % et plus', 'Je préfère ne pas répondre'] },
    { n: 10, s: 'B', label: 'Avant de partir, as-tu reçu un accompagnement à l’orientation ?', type: 'check', short: 'Accompagnement orientation', exclusive: ['Non, aucun'], options: ['Non, aucun', 'Oui, à l’école (préfet, enseignant, conseiller)', 'Oui, par une agence ou un consultant d’études', 'Oui, par ma famille ou des proches', 'Oui, par un salon ou une séance d’information', 'Oui, par mes propres recherches sur internet'] },
    { n: 11, s: 'C', label: 'Quelles ont été les principales raisons de ton départ ?', type: 'check', max: 2, short: 'Raisons du départ', other: 'Autre', options: ['La qualité des études', 'Un diplôme reconnu à l’international', 'Les perspectives d’emploi', 'Les conditions d’études en RDC', 'Une bourse obtenue', 'Rejoindre de la famille', 'Une filière qui n’existe pas en RDC', 'Autre'] },
    { n: 12, s: 'C', label: 'Qui ou quoi a le plus influencé ton choix du pays et de la filière ?', type: 'check', max: 2, short: 'Influences', options: ['Moi-même', 'Mes parents', 'D’autres membres de la famille', 'Des amis ou anciens élèves déjà partis', 'L’école ou un enseignant', 'Une agence d’études', 'Les réseaux sociaux', 'La diaspora congolaise'] },
    { n: 13, s: 'C', label: 'Dans quel domaine as-tu étudié à l’étranger ?', type: 'radio', short: 'Domaine d’études', other: 'Autre', options: ['Sciences et ingénierie', 'Informatique et numérique', 'Médecine et santé', 'Économie, gestion, commerce', 'Droit et sciences politiques', 'Lettres, langues, communication', 'Sciences sociales, psychologie', 'Arts, architecture, design', 'Autre'] },
    { n: 14, s: 'C', label: 'Ce domaine avait-il un lien avec ta section aux humanités ?', type: 'radio', short: 'Lien domaine/section', options: ['Oui, un lien direct', 'Oui, en partie', 'Non, aucun lien'] },
    { n: 15, s: 'C', label: 'Avant de partir, te sentais-tu bien informé(e) sur les études et la vie dans ce pays ?', type: 'radio', short: 'Niveau d’information', options: ['Très bien informé(e)', 'Assez bien', 'Peu informé(e)', 'Pas du tout'] },
    { n: 16, s: 'D', label: 'Ton niveau acquis à Kinshasa t’a-t-il permis de suivre en première année ?', type: 'radio', short: 'Niveau suffisant', options: ['Oui, tout à fait', 'Plutôt oui', 'Plutôt non', 'Pas du tout'] },
    { n: 17, s: 'D', label: 'Dans quelles matières l’écart de niveau a-t-il été le plus fort ?', type: 'check', max: 2, short: 'Matières à écart', exclusive: ['Aucun écart particulier'], options: ['Mathématiques', 'Sciences (physique, chimie, biologie)', 'Informatique', 'Expression écrite dans la langue des cours', 'Anglais', 'Méthodologie (rédaction, recherche)', 'Aucun écart particulier'] },
    { n: 18, s: 'D', label: 'Quelles méthodes de travail ont été les plus difficiles ?', type: 'check', max: 2, short: 'Méthodes difficiles', exclusive: ['Aucune difficulté particulière'], options: ['Travailler en autonomie, s’organiser', 'Le travail de groupe', 'La prise de parole, les exposés', 'La recherche documentaire', 'Les outils numériques', 'Le système d’évaluation, les examens', 'Aucune difficulté particulière'] },
    { n: 19, s: 'D', label: 'La langue a-t-elle été un obstacle dans tes études ?', type: 'radio', short: 'Langue obstacle', options: ['Oui, un obstacle majeur : les cours n’étaient pas en français', 'Oui, quelques difficultés (vocabulaire, accent, expression)', 'Non, aucun obstacle'],
      followUp: { when: 'Oui, un obstacle majeur : les cours n’étaient pas en français', name: 'Q19b', label: 'Si les cours n’étaient pas en français, dans quelle langue ?', short: 'Langue des cours' } },
    { n: 20, s: 'E', label: 'Quelles difficultés as-tu rencontrées pendant ta première année ?', type: 'check', max: 3, short: 'Difficultés 1re année', options: ['Académiques', 'Linguistiques', 'Financières', 'Administratives (visa, titre de séjour)', 'Trouver un logement', 'Solitude, isolement', 'Discrimination, racisme', 'Climat, alimentation, mode de vie'] },
    { n: 21, s: 'E', label: 'Sur le plan psychologique, qu’as-tu ressenti pendant la première année ?', type: 'check', short: 'Ressenti psychologique', exclusive: ['Rien de particulier'], options: ['Un stress ou une anxiété importants', 'De la solitude', 'Le mal du pays', 'Une perte de confiance en moi', 'Un épuisement, une grande fatigue', 'Une pression liée aux attentes de ma famille', 'Rien de particulier'] },
    { n: 22, s: 'E', label: 'Quand ça n’allait pas, vers qui t’es-tu tourné(e) ?', type: 'check', max: 2, short: 'Soutien', exclusive: ['Personne'], options: ['Ma famille', 'Des amis congolais', 'Des amis du pays d’accueil', 'Mon église ou une communauté', 'Un service d’aide de l’université', 'Un psychologue', 'Personne'] },
    { n: 23, s: 'E', label: 'Combien de temps t’a-t-il fallu pour te sentir vraiment adapté(e) ?', type: 'radio', short: 'Délai d’adaptation', options: ['Moins de 3 mois', '3 à 6 mois', '6 mois à 1 an', 'Plus d’un an', 'Je ne me sens pas encore adapté(e)'] },
    { n: 24, s: 'F', label: 'Depuis ton arrivée, as-tu…', type: 'check', short: 'Parcours', options: ['Réussi chaque année du premier coup', 'Redoublé une ou plusieurs années', 'Changé de filière', 'Changé d’établissement ou de pays', 'Interrompu tes études un moment', 'Abandonné tes études'] },
    { n: 25, s: 'F', label: 'Si tu as redoublé, changé de filière ou abandonné, quelle en était la raison principale ?', type: 'check', max: 2, short: 'Raison réorientation/abandon', exclusive: ['Pas concerné(e)'], options: ['Le niveau était trop élevé', 'La filière ne me correspondait pas', 'Des problèmes financiers', 'Des problèmes de papiers', 'Ma santé ou mon moral', 'Un travail à côté des études', 'Des raisons familiales', 'Pas concerné(e)'] },
    { n: 26, s: 'G', label: 'As-tu trouvé un stage pendant tes études ?', type: 'radio', short: 'Stage', options: ['Oui, facilement', 'Oui, mais difficilement', 'Non, je n’en ai pas trouvé', 'Je n’en ai pas encore cherché'] },
    { n: 27, s: 'G', label: 'Quelle est ta situation professionnelle aujourd’hui ?', type: 'radio', short: 'Situation professionnelle', options: ['Emploi dans mon domaine d’études', 'Emploi hors de mon domaine', 'Job étudiant uniquement', 'À la recherche d’un emploi', 'Entrepreneur(e)', 'Pas encore concerné(e)'] },
    { n: 28, s: 'G', label: 'Quels obstacles as-tu rencontrés pour trouver un stage ou un emploi ?', type: 'check', max: 2, short: 'Obstacles emploi', exclusive: ['Aucun obstacle', 'Pas encore concerné(e)'], options: ['Le manque de réseau', 'Le titre de séjour, le permis de travail', 'Un diplôme ou une expérience peu reconnus', 'La discrimination', 'La langue', 'Le manque d’expérience', 'Aucun obstacle', 'Pas encore concerné(e)'] },
    { n: 29, s: 'H', label: 'Si c’était à refaire, que choisirais-tu ?', type: 'radio', short: 'Si c’était à refaire', options: ['Le même pays et la même filière', 'Le même pays, une autre filière', 'Un autre pays', 'Étudier en RDC', 'Je ne sais pas'] },
    { n: 30, s: 'H', label: 'Ce que tu aurais voulu savoir ou apprendre à Kinshasa avant de partir, et le conseil que tu donnerais à un élève de 6e qui pense partir :', type: 'text', short: 'Conseil libre', optional: true },
  ],
  testimony: { label: 'Accepterais-tu de témoigner ?', note: 'Nous recherchons des jeunes pour raconter leur parcours en moins d’une minute, en vidéo ou en audio. Ta participation est libre.', options: ['Oui, en vidéo', 'Oui, en audio seulement', 'Non, merci'], contactLabel: 'Ton contact (WhatsApp ou e-mail), conservé séparément de tes réponses' },
};

/** Regroupement des pays en zones de suivi. */
export const ZONES = {
  Europe: ['France', 'Belgique', 'Suisse', 'Allemagne', 'Royaume-Uni'],
  'Amérique du Nord': ['Canada', 'États-Unis'],
  Maghreb: ['Maroc', 'Algérie', 'Tunisie'],
  Autres: ['Afrique du Sud', 'Autre pays'],
};
/** Cibles indicatives sur 300 réponses (à valider par l'équipe). */
export const CIBLES_ZONE = { Europe: 120, 'Amérique du Nord': 70, Maghreb: 80, Autres: 30 };
export const CIBLE_TOTALE = 300;
