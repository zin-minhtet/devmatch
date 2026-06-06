import { randomUUID, UUID } from 'crypto';

export type Profile = {
  id: UUID;
  name: string;
  description: string;
};

export const profiles: Profile[] = [
  {
    id: randomUUID(),
    name: 'Alex Chen',
    description:
      'Senior Full Stack Developer specializing in React and Node.js.',
  },
  {
    id: randomUUID(),
    name: 'Priya Patel',
    description: 'DevOps Engineer focused on CI/CD pipelines and Kubernetes.',
  },
  {
    id: randomUUID(),
    name: 'Marcus Johnson',
    description: 'Backend Engineer architecting microservices in Go.',
  },
  {
    id: randomUUID(),
    name: 'Elena Rodriguez',
    description: 'Frontend Developer expert in accessibility and UI design.',
  },
  {
    id: randomUUID(),
    name: 'David Kim',
    description: 'Machine Learning Engineer building predictive models.',
  },
  {
    id: randomUUID(),
    name: "Sarah O'Connor",
    description: 'Site Reliability Engineer ensuring 99.99% system uptime.',
  },
  {
    id: randomUUID(),
    name: 'Jamal Williams',
    description: 'Mobile App Developer for iOS and Android platforms.',
  },
  {
    id: randomUUID(),
    name: 'Li Wei',
    description: 'Data Engineer managing large-scale ETL processes.',
  },
  {
    id: randomUUID(),
    name: 'Emma Thompson',
    description:
      'Security Engineer specializing in application penetration testing.',
  },
  {
    id: randomUUID(),
    name: 'Carlos Mendez',
    description: 'Cloud Architect designing serverless solutions on AWS.',
  },
  {
    id: randomUUID(),
    name: 'Aisha Mohammed',
    description:
      'QA Automation Engineer writing tests in Selenium and Cypress.',
  },
  {
    id: randomUUID(),
    name: "Ryan O'Neil",
    description: 'Database Administrator optimizing PostgreSQL performance.',
  },
  {
    id: randomUUID(),
    name: 'Sophie Dubois',
    description: 'Embedded Systems Programmer for IoT devices.',
  },
  {
    id: randomUUID(),
    name: 'Kenji Tanaka',
    description: 'Game Developer using Unity and C#.',
  },
  {
    id: randomUUID(),
    name: 'Isabella Rossi',
    description: 'Technical Lead managing an agile development team.',
  },
  {
    id: randomUUID(),
    name: 'Omar Hassan',
    description: 'Blockchain Developer creating smart contracts.',
  },
  {
    id: randomUUID(),
    name: 'Grace Lee',
    description: 'UX Engineer bridging the gap between design and code.',
  },
  {
    id: randomUUID(),
    name: 'Lucas Silva',
    description: 'Solutions Architect integrating third-party APIs.',
  },
  {
    id: randomUUID(),
    name: 'Nina Volkov',
    description: 'Compiler Engineer working on language tooling.',
  },
  {
    id: randomUUID(),
    name: 'Thomas Wright',
    description: 'Staff Engineer driving technical strategy and mentorship.',
  },
];
