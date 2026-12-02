export interface PersonalData {
  name: string;
  shortName: string;
  logo: string;
  tagline: string;
  headlineIntro: string;
  location: string;
  country: string;
  status: string;
  roles: string[];
  bio: string;
  aboutStory: {
    lead: string;
    paragraphs: string[];
  };
  metrics: {
    label: string;
    value: string;
    description: string;
  }[];
  socials: {
    name: string;
    url: string;
    icon: string;
    handle: string;
  }[];
  cvUrl: string;
}

export const personalData: PersonalData = {
  name: 'Muhammad Zaki',
  shortName: 'Zaki',
  logo: 'ZAKI.',
  tagline: 'Ensuring Quality Through Precision, Delivering Reliable Software',
  headlineIntro: "HELLO, I'M",
  location: 'Bandung',
  country: 'Indonesia',
  status: 'Open to Opportunities',
  roles: [
    'QA Engineer',
    'Data Analyst',
    'Data Scientist',
    'AI Engineer',
    'Machine Learning Enthusiast',
  ],
  bio: 'I am an Informatics Engineering graduate specializing in Software Testing & Quality Assurance, Data Analytics, and Artificial Intelligence dedicated to delivering bug-free, reliable, and technology-driven solutions.',
  aboutStory: {
    lead: 'Beyond the Code, Into the Possibilities.',
    paragraphs: [
      'I am a fresh graduate in Informatics Engineering from Institut Teknologi Nasional Bandung with a strong focus on Software Quality Assurance, Data Science, Artificial Intelligence, and Web Development.',
      'Throughout my academic journey and organizational experiences, I have developed practical skills in conducting end-to-end software testing, ensuring system reliability, building machine learning models, analyzing data, and developing web-based & IoT solutions.',
      'I enjoy exploring new technologies, solving complex problems, and transforming ideas into meaningful digital solutions.',
    ],
  },
  metrics: [
    {
      label: 'GPA',
      value: '3.76',
      description: 'Bachelor of Informatics Engineering (ITENAS Bandung)',
    },
    {
      label: 'Core Pillars',
      value: '5+',
      description: 'QA & Software Testing, Data Analytics, ML/AI, Web Engineering & IoT Solutions',
    },
    {
      label: 'Industry Certifications',
      value: '8',
      description: 'NVIDIA, HCIA-AI, Komdigi, Dibimbing, DSF & RevoU',
    },
    {
      label: 'Team Leadership',
      value: '20',
      description: 'Staff members coordinated across national event operations',
    },
  ],
  socials: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/muhammadzakimahranmufid',
      icon: 'linkedin',
      handle: 'linkedin.com/in/muhammadzakimahranmufid',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/zaki-911',
      icon: 'github',
      handle: 'github.com/zaki-911',
    },
    {
      name: 'Email',
      url: 'mailto:zakimahran911@gmail.com',
      icon: 'mail',
      handle: 'zakimahran911@gmail.com',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/zakimfd_/',
      icon: 'instagram',
      handle: '@zakimfd_',
    },
  ],
  cvUrl: '/cv/Muhammad-Zaki-CV.pdf',
};
