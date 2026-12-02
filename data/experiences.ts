export interface ExperienceItem {
  id: string;
  number: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: string;
  descriptionPoints: string[];
  technologies?: string[];
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'dj-works-bandung',
    number: '01',
    company: 'DJWorks Bandung',
    role: 'Digital Marketing Specialist',
    period: 'Apr 2026 – Oct 2026 (Full-time)',
    location: 'Bandung, Indonesia',
    type: 'DIGITAL MARKETING & BRANDING',
    descriptionPoints: [
      'Managed end-to-end digital marketing initiatives and content creation focused on vehicle detailing, protection, and restoration services.',
      'Produced high-quality photo and video collateral, documented service workflows, and curated digital assets to boost brand presence across social platforms.',
      'Enhanced brand visibility and customer engagement through consistent, visually compelling promotional campaigns.',
      'Streamlined digital asset organization and content production workflows to ensure brand-aligned marketing execution.',
    ],
    technologies: [
      'Digital Marketing',
      'Content Creation',
      'Photo & Video Production',
      'Brand Strategy',
      'Asset Management',
    ],
  },
  {
    id: 'diskominfo-bandung',
    number: '02',
    company: 'Diskominfo Kota Bandung',
    role: 'Full Stack Developer Intern',
    period: 'Internship Experience',
    location: 'Bandung, Indonesia',
    type: 'Government Tech Internship',
    descriptionPoints: [
      'Developed a web-based government asset management application using React.js, Node.js, Express.js, and PostgreSQL.',
      'Implemented JWT authentication and role-based access control to enforce secure multi-department authorization.',
      'Developed QR code integration, geotagging, asset lending, and digital validation workflows for physical property records.',
      'Contributed to building a structured, auditable, and efficient asset management system for public sector administration.',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT', 'QR Code', 'Geotagging'],
  },
  {
    id: 'hima-sponsorship',
    number: '03',
    company: 'Himpunan Mahasiswa Informatika – ITENAS',
    role: 'Manager of Sponsorship',
    period: 'Organizational Leadership',
    location: 'Bandung, Indonesia',
    type: 'Student Organization Leadership',
    descriptionPoints: [
      'Coordinated and managed 20 staff members across all sponsorship and external partnership operations.',
      'Led sponsorship acquisition and partnership development strategies with corporate partners and public agencies.',
      'Managed sponsorship contributions involving fresh money, in-kind sponsorship, and high-reach media partnerships.',
      'Supported the execution of IDTC (Itenas Digital Transformation Competition), a national-level technology competition.',
      'Managed sponsorship initiatives and fundraising pipelines for various high-impact organizational programs.',
    ],
    technologies: ['Leadership', 'Partnership Development', 'Budget Planning', 'Stakeholder Management', 'Public Relations'],
  },
  {
    id: 'hima-psdm',
    number: '04',
    company: 'Himpunan Mahasiswa Informatika – ITENAS',
    role: 'Staff of Human Resource Development (PSDM)',
    period: 'Organizational Development',
    location: 'Bandung, Indonesia',
    type: 'Student Organization Member',
    descriptionPoints: [
      'Supported member development through structured organizational training, capacity building, and performance evaluation.',
      'Helped foster a collaborative, supportive, and growth-oriented organizational culture across student cohorts.',
      'Facilitated team orientation sessions and internal knowledge sharing for incoming department members.',
    ],
    technologies: ['HR Development', 'Organizational Training', 'Performance Evaluation', 'Team Facilitation'],
  },
];
