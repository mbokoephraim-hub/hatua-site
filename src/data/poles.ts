/**
 * Les 4 pôles de la fondation (source : Profil de l'organisation).
 * Trois pôles d'action (School & Life, Skills & Leadership, Community) et un pôle transversal (Research & Impact).
 * `icon` = nom d'une icône définie dans src/components/Icon.astro.
 */
export interface Pole {
  id: string;
  title: string;
  englishName: string;
  icon: string;
  tagline: string; // phrase d'accroche du pôle
  summary: string; // une phrase pour les cartes
  context: string[]; // « Le contexte » : 2 à 4 paragraphes
  contextTitle: string; // titre court du contexte
  why: string; // « Pourquoi ce pôle »
  goals: string[]; // « Ce que nous voulons accomplir »
  domains: { title: string; text: string }[]; // « Nos domaines d'action »
  how: string[]; // « Comment nous agissons »
  audience: string[]; // « Pour qui »
  changes: string[]; // « Les changements que nous visons »
  quote: string; // phrase de conclusion
}

export const poles: Pole[] = [
  {
    id: 'school-life',
    title: 'School & Life',
    englishName: 'HATUA School & Life',
    icon: 'book',
    tagline: 'Apprendre à l’école, grandir pour la vie.',
    summary: 'L’éducation de l’enfant et du jeune : sa scolarité, son orientation et la construction de sa personne.',
    contextTitle: 'Là où tout commence',
    context: [
      'L’école est le premier lieu où se joue le développement d’un enfant. C’est là qu’il acquiert des savoirs, mais aussi qu’il découvre qui il est et fait ses premiers grands choix.',
      'La République démocratique du Congo compte l’une des populations les plus jeunes du monde. La gratuité de l’enseignement de base, instaurée en 2019, a ouvert l’école à des millions d’enfants supplémentaires. L’enjeu n’est plus seulement d’entrer à l’école, mais d’y apprendre avec sens. Classes chargées, manque de supports, peu de temps pour l’accompagnement individuel : beaucoup d’élèves avancent sans repères sur leurs propres talents.',
      'À la fin de l’éducation de base, vers 13 ou 14 ans, chaque élève choisit la section qu’il suivra aux humanités. Ce choix oriente ses études, son métier et souvent toute sa trajectoire. Il se fait pourtant trop souvent sous l’influence de la famille ou des amis, sans connaître les débouchés.',
      'L’école transmet des connaissances, mais elle a rarement les moyens d’aider l’enfant à se connaître, à gérer ses émotions, à vivre avec les autres et à décider.',
    ],
    why: 'Parce que le développement d’un enfant ne se résume pas à ses notes. Nous voulons que l’école soit un lieu où l’on apprend à savoir, à se connaître et à choisir.',
    goals: [
      'Aider les élèves à faire des choix scolaires éclairés, en connaissant les sections et leurs débouchés.',
      'Renforcer le sens et la qualité des apprentissages.',
      'Développer la connaissance de soi, la confiance et la capacité à décider.',
      'Associer les familles et les enseignants à l’accompagnement des élèves.',
      'Mettre à disposition des écoles des outils pédagogiques simples et adaptés.',
      'Contribuer à la réflexion sur les réformes et les politiques éducatives.',
    ],
    domains: [
      { title: 'Éducation à l’orientation scolaire', text: 'Comprendre ses influences, découvrir ses talents, connaître les sections et choisir en connaissance de cause.' },
      { title: 'Réussite et qualité des apprentissages', text: 'Donner du sens aux savoirs et soutenir les élèves dans leur parcours.' },
      { title: 'Compétences de vie', text: 'Connaissance de soi, gestion des émotions, relations aux autres, prise de décision.' },
      { title: 'Lien école–famille', text: 'Faire des parents de véritables partenaires de l’éducation de leurs enfants.' },
      { title: 'Outils pédagogiques', text: 'Livrets, fiches et supports conçus pour les élèves, les enseignants et les familles.' },
      { title: 'Réformes éducatives', text: 'Analyser et nourrir le débat sur l’évolution du système éducatif.' },
    ],
    how: [
      'Des ateliers participatifs en classe, organisés en parcours sur l’année',
      'Des livrets, fiches et passeports d’orientation remis aux élèves',
      'La formation des enseignants, éducateurs et facilitateurs',
      'Des rencontres avec les parents',
      'Des partenariats avec les établissements et les autorités éducatives',
    ],
    audience: [
      'Élèves de l’éducation de base et des humanités',
      'Enseignants et conseillers pédagogiques',
      'Parents et familles',
      'Directions d’établissements scolaires',
    ],
    changes: [
      'Des élèves capables d’expliquer leur choix de section',
      'Une meilleure connaissance des filières et des métiers',
      'Plus de confiance et d’autonomie',
      'Des familles et des écoles mieux outillées',
    ],
    quote: 'Une bonne école n’apprend pas seulement à réussir un examen ; elle apprend à se connaître et à choisir.',
  },
  {
    id: 'skills-leadership',
    title: 'Skills & Leadership',
    englishName: 'HATUA Skills & Leadership',
    icon: 'flag',
    tagline: 'Développer ses talents, prendre sa place, entraîner les autres.',
    summary: 'L’éducation du jeune et de l’adulte : ses compétences, son insertion professionnelle et sa capacité à conduire.',
    contextTitle: 'Entre le diplôme et l’emploi',
    context: [
      'Chaque année, de nombreux jeunes terminent leurs études et découvrent que le diplôme, à lui seul, n’ouvre pas toujours les portes.',
      'Les emplois formels restent rares et le secteur informel occupe une grande partie des actifs. Entre ce que les jeunes ont appris et ce que le marché attend, l’écart est souvent important : compétences pratiques, maîtrise du numérique, capacité à communiquer, à travailler en équipe et à résoudre des problèmes. L’orientation professionnelle est presque absente : beaucoup choisissent leurs études sans connaître les métiers auxquels elles mènent.',
      'Dans le même temps, le numérique et l’entrepreneuriat ouvrent de nouvelles voies pour ceux qui y sont préparés.',
      'Nos sociétés ont aussi besoin de personnes capables de prendre des responsabilités, de lancer des initiatives et de mobiliser les autres. Les femmes et les jeunes femmes restent trop peu présentes dans les rôles de décision. Or le leadership ne s’hérite pas : il s’apprend.',
    ],
    why: 'Parce que trouver sa place exige plus qu’un diplôme : des compétences, de la confiance, un réseau et la capacité d’agir avec et pour les autres.',
    goals: [
      'Aider les jeunes et les adultes à découvrir les métiers et à construire un projet professionnel.',
      'Développer les compétences techniques, numériques et transversales.',
      'Préparer aux stages, à l’emploi et à l’entrepreneuriat.',
      'Former des leaders responsables, engagés dans leur milieu.',
      'Favoriser l’accès des femmes et des jeunes femmes aux compétences et aux responsabilités.',
      'Rapprocher le monde de la formation et celui du travail.',
    ],
    domains: [
      { title: 'Orientation professionnelle', text: 'Découvrir les métiers et les secteurs, et construire un projet réaliste.' },
      { title: 'Compétences numériques et techniques', text: 'Des savoir-faire concrets, utiles sur le marché du travail.' },
      { title: 'Compétences transversales', text: 'Communication, travail en équipe, organisation, résolution de problèmes.' },
      { title: 'Employabilité et insertion', text: 'Préparer un CV, un entretien, un stage, un premier emploi.' },
      { title: 'Entrepreneuriat', text: 'Transformer une idée en activité et apprendre à la faire vivre.' },
      { title: 'Leadership', text: 'Se conduire soi-même, puis conduire un groupe ou un projet.' },
    ],
    how: [
      'Des parcours de formation courts, pratiques et orientés vers l’action',
      'Le mentorat et les rencontres avec des professionnels',
      'Des mises en situation : simulations d’entretien, projets réels',
      'La formation des bénévoles, facilitateurs et porteurs d’initiatives',
      'Des partenariats avec les entreprises et les organisations',
    ],
    audience: [
      'Jeunes en fin de secondaire et étudiants',
      'Jeunes diplômés et jeunes en recherche d’emploi',
      'Femmes et jeunes femmes',
      'Adultes en formation ou en reconversion',
      'Bénévoles et acteurs communautaires',
    ],
    changes: [
      'Des projets professionnels clairs',
      'Des compétences acquises et reconnues',
      'Des stages, emplois ou activités créés',
      'Des personnes qui prennent des responsabilités',
    ],
    quote: 'Le leadership n’est pas un titre : c’est la capacité de prendre ses responsabilités et de faire avancer les autres.',
  },
  {
    id: 'community',
    title: 'Community',
    englishName: 'HATUA Community',
    icon: 'users',
    tagline: 'Apprendre ensemble pour se développer ensemble.',
    summary: 'L’éducation au développement : faire de chaque action dans une communauté une occasion d’apprendre et de grandir.',
    contextTitle: 'Un développement qui dure',
    context: [
      'Beaucoup d’initiatives apportent des équipements ou des biens à une communauté. Trop souvent, une fois le projet terminé, ils cessent d’être utilisés, faute de savoir-faire pour les gérer et les entretenir.',
      'En ville comme au village, les communautés disposent pourtant de ressources précieuses : des savoirs locaux, des solidarités, des leaders, des idées. Ce qui leur manque souvent, ce sont des espaces pour apprendre ensemble : identifier leurs besoins, fixer leurs priorités, planifier, gérer un projet commun et le faire durer.',
      'Nous croyons qu’un développement durable est un développement approprié. Une communauté qui comprend, décide et gère elle-même ses projets n’a pas seulement reçu une solution : elle a gagné une capacité.',
      'C’est pourquoi, quelle que soit la forme de notre intervention, un centre de formation, un point d’eau ou une action de solidarité, nous la concevons d’abord comme un apprentissage collectif.',
    ],
    why: 'Parce que l’éducation est la condition d’un développement durable. Nos projets communautaires sont divers ; leur but est le même : que la communauté apprenne et devienne capable d’agir.',
    goals: [
      'Aider les communautés à identifier leurs besoins et leurs priorités.',
      'Renforcer les capacités locales à concevoir, gérer et entretenir des projets.',
      'Créer des espaces de formation et d’apprentissage de proximité.',
      'Soutenir l’éducation des enfants à travers la mobilisation de la communauté.',
      'Encourager la participation des femmes et des jeunes aux décisions.',
      'Intervenir partout où un besoin existe, en RDC comme ailleurs.',
    ],
    domains: [
      { title: 'Éducation au développement', text: 'Comprendre son milieu, ses ressources et ses défis pour mieux agir.' },
      { title: 'Formation de proximité', text: 'Des centres et espaces de formation ouverts aux jeunes, aux femmes et aux adultes.' },
      { title: 'Projets accompagnés', text: 'Eau, environnement, santé de base : chaque réalisation s’accompagne d’une formation à sa gestion.' },
      { title: 'Solidarité éducative', text: 'Des actions de soutien liées à la scolarisation et à l’apprentissage.' },
      { title: 'Gouvernance locale', text: 'Des comités et des relais formés pour décider et gérer ensemble.' },
      { title: 'Changement de pratiques', text: 'Sensibiliser et accompagner l’évolution des habitudes qui freinent le développement.' },
    ],
    how: [
      'Un diagnostic participatif avec les habitants',
      'La co-construction des projets avec la communauté',
      'La formation de comités et de relais communautaires',
      'Un accompagnement dans la durée',
      'Un transfert progressif de la gestion à la communauté',
    ],
    audience: [
      'Communautés urbaines et rurales',
      'Leaders et organisations communautaires',
      'Femmes et jeunes',
      'Familles et autorités locales',
    ],
    changes: [
      'Des comités capables de gérer leurs projets',
      'Des réalisations entretenues après notre départ',
      'De nouvelles compétences dans la communauté',
      'Une participation plus large aux décisions',
    ],
    quote: 'Nous n’apportons pas seulement des solutions : nous aidons les communautés à les construire et à les faire durer.',
  },
  {
    id: 'research-impact',
    title: 'Research & Impact',
    englishName: 'HATUA Research & Impact',
    icon: 'chart',
    tagline: 'Comprendre pour mieux éduquer, mesurer pour mieux progresser.',
    summary: 'L’éducation qui mène à la recherche : étudier, documenter, publier et mesurer les effets de nos actions.',
    contextTitle: 'Mieux connaître pour mieux agir',
    context: [
      'Les décisions en matière d’éducation reposent encore trop souvent sur peu de données locales. Les réalités des élèves, des familles et des jeunes restent mal connues.',
      'Comment les élèves choisissent-ils leur filière ? Que vivent les jeunes lors du passage de l’école à l’université, ou de Kinshasa à l’étranger ? Pourquoi certains abandonnent-ils ? Ces questions sont rarement documentées avec rigueur. Les savoirs produits en Afrique sur l’éducation africaine restent rares et peu diffusés.',
      'Par ailleurs, de nombreux programmes mesurent leur réussite au nombre de participants plutôt qu’aux changements réellement obtenus.',
      'Notre pôle de recherche répond à ces deux besoins : produire des connaissances utiles à tous les acteurs de l’éducation, et vérifier que nos propres actions changent vraiment quelque chose. Il est transversal : il sert les trois autres pôles.',
    ],
    why: 'Parce qu’on ne peut bien éduquer que ce que l’on comprend. Chaque action doit reposer sur l’observation, et chaque résultat doit nourrir l’action suivante.',
    goals: [
      'Produire des connaissances fiables sur les réalités éducatives.',
      'Réaliser des diagnostics avant de concevoir nos programmes.',
      'Mesurer les changements réellement produits par nos actions.',
      'Documenter et capitaliser nos expériences.',
      'Publier des études, des articles, des revues et des ouvrages.',
      'Nourrir le débat public et les politiques éducatives.',
    ],
    domains: [
      { title: 'Études et enquêtes', text: 'Questionnaires, entretiens et analyses sur les parcours et les choix éducatifs.' },
      { title: 'Diagnostics', text: 'Comprendre un contexte et ses besoins avant d’agir.' },
      { title: 'Suivi et évaluation', text: 'Mesurer ce qui a été appris, appliqué et transformé.' },
      { title: 'Documentation', text: 'Garder la mémoire de nos programmes et en tirer des enseignements.' },
      { title: 'Publications', text: 'Articles, revues, rapports et livres sur l’éducation.' },
      { title: 'Dialogue sur les politiques', text: 'Partager nos résultats avec les décideurs et les acteurs du secteur.' },
    ],
    how: [
      'Des méthodes mixtes : questionnaires, entretiens, groupes de discussion, observation',
      'L’analyse rigoureuse des données',
      'Des partenariats avec les universités et les chercheurs',
      'Le respect de l’éthique : consentement, anonymat, protection des mineurs',
      'La restitution publique des résultats',
    ],
    audience: [
      'Les équipes et les programmes de HATUA',
      'Les écoles et les autorités éducatives',
      'Les chercheurs et les universités',
      'Les partenaires, les bailleurs et le grand public',
    ],
    changes: [
      'Des décisions fondées sur des données',
      'Des programmes qui s’améliorent en continu',
      'Des connaissances partagées et publiées',
      'Un impact démontré, pas seulement affirmé',
    ],
    quote: 'Des programmes fondés non seulement sur des intuitions, mais sur l’observation, les données et l’apprentissage.',
  },
];
