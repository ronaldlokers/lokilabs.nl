export type Job = {
  when: string;
  role: string;
  org?: string;
  // Shown instead of an "@ org" attribution for non-employer chapters —
  // "@ lokilabs" previously read exactly like a real employer.
  tag?: string;
  desc?: string;
};

export const jobs: Job[] = [
  {
    when: 'dec 2024 → now',
    role: 'Career break',
    tag: 'recovery · own projects',
    desc: 'A break to recover, also used to broaden my skills. Built Confetti, an open source project-management app in Vue, Nuxt and TypeScript, with AI as a daily development partner; tested with Vitest and Playwright. Also built a multi-node Kubernetes cluster run like production, with GitOps and Prometheus/Grafana monitoring. Fully recovered and ready to get back to work.',
  },
  {
    when: 'may 2024 → nov 2024',
    role: 'Consultant · Software Engineer',
    org: 'Oliver IT',
    desc: 'Full-stack internal applications for enterprise clients in Node.js, TypeScript and React. Set up CI/CD pipelines with GitHub Actions and advised stakeholders on approach and technical choices.',
  },
  {
    when: '2019 → 2023',
    role: 'Senior Software Engineer',
    org: 'Mendix',
    desc: "Mendix Studio's Page Editor, used by thousands of developers worldwide. Designed and built reusable React components that customers use as building blocks for their apps, in a large TypeScript codebase. Contributed to component architecture across teams, worked within the design system and closely with design and product, and mentored junior engineers.",
  },
  {
    when: '2012 → 2019',
    role: 'Medior Front-end Developer',
    org: 'Coolblue',
    desc: 'Frontend of the webshops through explosive growth (~20 to 100+ engineers). Cut frontend build times from 2m45s to a few seconds; led the SMACSS modularization of the CSS; built a React + TypeScript customer-service tool; added a mobile view to a desktop-only site, later converted to mobile first; mentored junior engineers.',
  },
  {
    when: '2010 → 2012',
    role: 'Front-end developer',
    org: 'Redhotminute',
    desc: 'Frontend and email templates in a .NET environment for Landal GreenParks, Van der Valk, Kia, Domino’s Pizza, and North Sea Jazz.',
  },
  {
    when: '2009 → 2010',
    role: 'Senior web nerd',
    org: 'medianerds',
    desc: 'Built and managed websites and newsletters.',
  },
  {
    when: '2007 → 2009',
    role: 'Interactive Designer',
    org: 'Pixel Reclame Producties',
    desc: 'Websites and newsletters for SMBs (valid XHTML!), plus SEO/SEA advisory.',
  },
  {
    when: '2006 → 2007',
    role: 'Webdeveloper',
    org: 'Crea10 Communicatie',
  },
  {
    when: '2005 → 2015',
    role: 'Owner / Front-end developer',
    org: 'h2o media',
    desc: 'Side business building websites for local clients, long before it was called freelancing.',
  },
];

export type Education = {
  when: string;
  what: string;
  where: string;
};

export const education: Education[] = [
  { when: '2025 → now', what: 'DevOps', where: 'Kubecraft' },
  { when: '2007 → 2008', what: 'Jong Ondernemen', where: 'ROCWB Radius College' },
  { when: '2004 → 2008', what: 'Media design 4 · Interactive designer', where: 'ROCWB Radius College' },
  { when: '2000 → 2004', what: 'VMBO', where: 'Markland College' },
];

export const skills: string[] = [
  'typescript · javascript',
  'vue · nuxt · pinia',
  'react · redux',
  'component architecture · design systems',
  'accessibility (wcag 2.2 aa)',
  'vitest · playwright',
  'node.js',
  'ci/cd — github actions · jenkins · teamcity',
  'docker · kubernetes · gitops',
  'prometheus · grafana',
];
