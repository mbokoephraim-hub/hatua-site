/** English version of the organisation profile texts (see src/data/profile.ts for the French source). */
import type { Profile } from '../profile';

export const profile: Profile = {
  signature: 'Every step counts.',
  steps: [
    { n: 1, label: 'Learn' },
    { n: 2, label: 'Understand' },
    { n: 3, label: 'Choose' },
    { n: 4, label: 'Act' },
    { n: 5, label: 'Pass on' },
    { n: 6, label: 'Help your own grow' },
  ],
  who: {
    lead: 'HATUA Foundation is a non-profit organisation dedicated to the development of people, children, young people and adults, and of communities. Our means of action is unique: education. That is the meaning of our signature: education for development.',
    paragraphs: [
      'We do not work for people’s future in their place: we help them develop, at every stage of their lives. We understand this education in its full breadth: at school, in working life, in building oneself, in relationships with others and in community life.',
    ],
  },
  why: {
    title: 'Why education?',
    lead: 'Because behind every lasting progress, for a person as for a community, there is someone who has learned something new.',
    paragraphs: [
      'A student who chooses a track without knowing where it leads, a young graduate who does not know how to enter the world of work, a community that receives equipment without the know-how to maintain it: behind these situations, the difficulty is often the same. A learning is missing.',
      'We believe education is the lever that makes all the others effective. A borehole, a training course or a scholarship produce lasting effects when they come with understanding, skills and the ability to decide.',
    ],
    observeTitle: 'What we observe',
    observations: [
      { title: 'Choices made too early and without landmarks', text: 'School and career choices are often made under influence, without information about fields and careers.' },
      { title: 'A gap between school and life', text: 'Academic knowledge is not always enough to find one’s way, work, start a business or get involved.' },
      { title: 'Communities rich in potential', text: 'Communities have resources and ideas, but sometimes lack spaces to learn together and act.' },
    ],
    callout: 'Informing is not enough. We must create the conditions for everyone to turn what they learn into decisions, skills and actions.',
  },
  commit: {
    title: 'In practice, we commit to',
    items: [
      'Support students in their school path and their orientation choices.',
      'Prepare young people and adults for working life.',
      'Train people able to lead themselves, cooperate and mobilise others.',
      'Make every community action an opportunity to learn and develop.',
      'Produce knowledge that informs education decisions.',
      'Make the progress actually achieved visible, through measurement.',
    ],
  },
  transversal: {
    title: 'A transversal education',
    lead: 'Our education does not stop at the classroom walls. It accompanies the person at every age and in each dimension of their life.',
    publicsTitle: 'It addresses three audiences',
    publics: [
      { title: 'The child', text: 'The one who learns at school, discovers their talents and makes their first choices.' },
      { title: 'Young people and adults', text: 'The one who finds their direction, trains, works, starts a business and keeps learning throughout life.' },
      { title: 'The community', text: 'The group that learns together to identify its needs and build its solutions.' },
    ],
    note: 'We do not separate these audiences: a child’s education also concerns their family, their school and their neighbourhood. That is why a single programme can reach the student, their parents and their teachers at the same time. This approach lets us act where learning really happens: at school, at home, at work and within the community.',
    dimensionsTitle: 'Four dimensions, one education',
    dimensionsLead: 'What we pass on touches four dimensions of life. They echo one another: a student who knows themselves better chooses their track better, and a community that learns together supports its children better.',
    dimensions: [
      { n: '01', title: 'Schooling', sub: 'Learning and succeeding on one’s path', text: 'Academic learning, the quality of school, school orientation and the reforms that make the education system evolve.' },
      { n: '02', title: 'The person', sub: 'Knowing and building oneself', text: 'Self-confidence, knowledge of one’s talents and values, the ability to decide and to set a course.' },
      { n: '03', title: 'Relationships', sub: 'Living and acting with others', text: 'Communication, cooperation, respect, citizenship and leadership in the service of a group.' },
      { n: '04', title: 'The community', sub: 'Developing together', text: 'The knowledge and know-how that allow a community to understand its needs and carry its own development.' },
    ],
    callout: 'Learning never stops. We want to be present at each of the steps that count.',
  },
  threads: {
    title: 'Our guiding threads',
    lead: 'Whatever the action, a school in Kinshasa, a survey among the diaspora or a project in a village, three questions guide everything we do.',
    items: [
      { title: 'What is being learned?', text: 'Every action must pass on an identifiable knowledge, skill or attitude. If nothing is learned, it is not a HATUA programme.' },
      { title: 'Who is learning?', text: 'The child, the young person, the adult or the community: we always know who we act for, and with whom.' },
      { title: 'What do they become able to do?', text: 'We aim for concrete change: choosing better, finding an internship, leading a group, maintaining a facility, deciding together.' },
    ],
    exampleTitle: 'An example',
    example: 'When a community needs a borehole, we do not simply deliver a water point. We train a committee that learns to manage it, maintain it and decide how it is used. The borehole becomes a tool of education for development.',
    callout: 'Our actions are varied; their meaning is unique. Each one is a way of educating.',
  },
  approach: {
    title: 'How we work',
    lead: 'An approach that starts from reality and moves forward, like our beneficiaries, one step at a time.',
    steps: [
      { title: 'Listen', text: 'Understand people, their realities and their needs before proposing a response.' },
      { title: 'Understand', text: 'Analyse what holds learning back: knowledge, skills, environment, opportunities.' },
      { title: 'Co-construct', text: 'Design programmes with students, families, schools and communities.' },
      { title: 'Pass on', text: 'Make people learn through experience: workshops, role-play, concrete projects.' },
      { title: 'Support', text: 'Follow up over time, because deep learning takes time.' },
      { title: 'Measure and improve', text: 'Evaluate what has changed and draw lessons for the next action.' },
    ],
    callout: 'Every programme must produce lessons that make the next one better.',
  },
  principles: {
    title: 'Our principles',
    lead: 'Ten values guide each of our decisions, from the design of a programme to its measurement.',
  },
  audiences: {
    publicsTitle: 'Our audiences',
    publicsLead: 'Depending on the programmes, we work with:',
    groups: [
      { title: 'Children and young people', items: ['Primary and secondary school students', 'Students and recent graduates', 'Young people looking for opportunities'] },
      { title: 'Adults', items: ['Parents and families', 'Teachers, educators and facilitators', 'Women and young women', 'Adults in training or changing careers'] },
      { title: 'Communities', items: ['Urban and rural communities', 'Community and youth organisations', 'Schools and universities'] },
    ],
    partnersTitle: 'Our partners',
    partnersLead: 'Education is everyone’s business. We build our programmes with:',
    partners: [
      'Public institutions in charge of education',
      'Schools and universities',
      'International organisations and foundations',
      'Companies and professionals',
      'Civil society organisations',
      'Researchers and the media',
      'Technical and financial partners',
      'The communities themselves',
    ],
    callout: 'Some educational challenges are too vast for a single organisation. Partnership is, for us, a lever for reach, skills and sustainability.',
  },
  impact: {
    title: 'Our approach to impact',
    lead: 'We refuse to reduce impact to the number of people in a room. An activity can bring many people together without anything actually being learned. For each programme, we follow several levels of progress, from first contact to the next step made possible. The Research & Impact area measures it.',
    levels: [
      { title: 'Reach', question: 'Who did we support?' },
      { title: 'Learning', question: 'What was understood?' },
      { title: 'Capacity', question: 'What can people now do better?' },
      { title: 'Outlook', question: 'Which perception has changed?' },
      { title: 'Action', question: 'What has been put into practice?' },
      { title: 'Progress', question: 'Which new step has become possible?' },
    ],
    callout: 'The last question is at the heart of our identity: which new step have we made possible?',
  },
  distinct: {
    title: 'What sets us apart',
    lead: 'Five fundamental choices that make HATUA Foundation a distinct actor.',
    items: [
      { title: 'One cause, education', text: 'We do not scatter our efforts: everything we do serves education, which makes our work clear and coherent.' },
      { title: 'Education for life', text: 'From the child to the adult and the community, we support learning where it is lived.' },
      { title: 'The field first', text: 'Our programmes respond to observed realities, not to ideas designed from a distance.' },
      { title: 'Research in the service of action', text: 'We document, measure and publish to improve our programmes and inform the sector.' },
      { title: 'Pathways, not just activities', text: 'An activity can spark reflection; a pathway supports a transformation.' },
    ],
    callout: 'Education is not a destination. It is a succession of steps that count.',
  },
  founder: {
    title: 'The founder',
    paragraphs: [
      'HATUA Foundation was born from a personal journey. Like many young people, Sublime Koyi Saley had to make orientation choices very early, surrounded by well-meaning advice but rarely by real questions about what she wanted to become.',
      'From this experience, and from her commitment to education and socio-educational initiatives, came a conviction: everyone deserves to discover all their possibilities and to be supported in choosing their own path.',
    ],
    quote: 'Informing is not enough. We must help everyone turn what they learn into decisions and actions.',
  },
  ambition: {
    title: 'Our ambition',
    lead: 'In the coming years, HATUA Foundation wants to:',
    items: [
      'Make orientation education a practice present in many schools.',
      'Offer pathways to prepare young people and adults for working life.',
      'Train a new generation of leaders committed to their communities.',
      'Support communities in education-for-development projects.',
      'Publish studies and books that feed reflection on education in Africa.',
      'Build lasting partnerships between schools, families, institutions and companies.',
    ],
  },
};
