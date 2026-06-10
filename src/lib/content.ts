export const TAGLINES = [
  'exploring the intersection of business and technology.',
  'a 0→1 builder, from design to production.',
  'engineering, product, design, and AI workflows.',
  'turning business goals into intuitive products.',
];

export const ABOUT = [
  "I'm a 0→1 builder who works where engineering, product, and design meet, turning business goals into intuitive, impactful products. With a Master's and Bachelor's in Information Systems Management from BYU, I pair technical depth with product strategy and UX.",
  "Over three years I've shipped scalable, user-focused solutions across AWS and GCP and full-stack web and mobile, on teams from startups to enterprise. Along the way I've automated workflows that unlocked an estimated $1M in ARR, improved platform performance by 11–23%, and lifted user engagement 30% with AI-driven features.",
  "I'm currently a Product Engineer at Contatta in the Greater Phoenix Area, using AI-assisted tools to move quickly from design to production. Let's connect if you're building products that put users first.",
];

export const ESSAYS = [
  {
    title: 'My Experiences at Stax',
    date: 'Aug 2025', read: '2 min',
    tags: ['software engineering', 'teamwork', 'career'],
    excerpt:
      "Working at a startup was the most fulfilling thing I could've done fresh out of college. I learned a ton about working in cross-functional teams and building features that drive value for customers.",
    body: `
      <h3>Reflections on My Time at STAX AI</h3>
      <p>Although my time at <strong>STAX AI</strong> was brief, I'm deeply grateful for every second of the journey. The past seven months as a software engineer there brought some of the most challenging yet rewarding experiences of my career so far.</p>
      <p>This role was my first full-time position after graduating college, and I couldn't have asked for a better place to start. Jumping into a startup environment gave me the chance to collaborate closely with product, design, and solutions teams, contributing to meaningful features and improvements from day one.</p>
      <p>One highlight was volunteering to help build a major feature that delivered significant value to our customers. What began as a chance to assist quickly grew into owning a large portion of the project. This experience taught me how to navigate the ups and downs of building technically complex features, integrating technologies like <strong>cloud micro-services, Docker containers, and Go APIs</strong> to create seamless front-end workflows.</p>
      <p>I also learned just as much from the mistakes I made as from the successes. These moments strengthened my skills not only in software engineering but also in <strong>communication, teamwork, and project management</strong>.</p>
      <p>Above all, I'm thankful for the talented colleagues who supported, challenged, and inspired me. My time at STAX AI reinforced my belief in the power of collaboration, innovation, and user-focused design, and I'm excited to carry these lessons into the next chapter of my career.</p>
      <p><em>Big things coming soon...</em></p>
    `,
  },
  {
    title: 'The Happiness Advantage by Shawn Achor',
    date: 'Aug 2024', read: '2 min',
    tags: ['book review'],
    excerpt:
      'Just finished reading The Happiness Advantage by Shawn Achor, and it gave me a whole new perspective on success, motivation, and resilience. This article shares a few insights that really stuck with me.',
    body: `
      <blockquote>"Happiness is the precursor to success, not merely the result..."</blockquote>
      <p>Just finished reading <em>The Happiness Advantage</em> by <strong>Shawn Achor</strong>, and it gave me a whole new perspective on success, motivation, and resilience. Here are a few insights that really stuck with me:</p>
      <h3>Key Insights</h3>
      <ul>
        <li><strong>The Losada Line</strong>: Positivity isn't just feel-good fluff. There's a tipping point where teams and individuals actually perform better. Teams that strive for a ratio of positive to negative interactions higher than <strong>3:1</strong> produce their best work.</li>
        <li><strong>Social Investment</strong>: In times of stress or challenges, our instinct might be to retreat... but the happiest and most resilient people do the opposite. They lean into their relationships. Investing in social connections is one of the most powerful tools we have for performance and well-being.</li>
        <li><strong>The Pygmalion Effect</strong>: When we believe in someone's potential (including our own), performance follows. Visualizing growth and believing in potential can rewire outcomes.</li>
      </ul>
      <p>Many of us fall into the trap of thinking that we'll be happy when we get that next promotion, or graduate college, or a number of other reasons. But the truth is, happiness leads to success, not the other way around. This book helped me realize that the most productive and beneficial course of action I can take is to be proactive in seeking out happiness.</p>
      <p>Choosing happiness now is actually an advantage... hence the title of the book. Happiness has been proven to make us more sharp, productive, and successful. The book provides several ideas for infusing everyday life with happiness.</p>
      <p>For anyone looking for their next read, I highly recommend this one!</p>
    `,
  },
];

export const PROJECTS = [
  {
    id: 'eyarc', n: '01', name: 'EYARC Experience',
    kind: 'EdTech — LMS platform',
    year: '2024',
    role: 'Founding engineer',
    stack: ['React', 'TypeScript', 'Python', 'Django', 'Supabase', 'AWS'],
    blurb: 'Founding engineer on an LMS platform that helps accounting students leverage AI to learn accounting concepts.',
    detail: 'Helped build the MVP from the ground up and launch to hundreds of students. I no longer work on it, but it is still active and run by an awesome team.',
    links: [
      { type: 'site', url: 'https://experience.eyarc.site' },
      { type: 'article', url: 'https://marriott.byu.edu/stories/student-experiences/building-an-educational-platform-one-module-at-a-time' },
    ],
  },
  {
    id: 'casa', n: '02', name: 'CASA',
    kind: 'Mobile — consumer',
    year: '2024',
    role: 'Co-founder, engineer',
    stack: ['SwiftUI', 'Swift', 'Node.js', 'Express', 'MongoDB', 'AWS'],
    blurb: 'College housing search, redefined — a mobile app that helps students find housing they will love based on their social connections.',
    detail: 'Includes listings, a social network, map view, and more. Check out the YouTube demo and launch post.',
    links: [
      { type: 'post', url: 'https://www.linkedin.com/posts/cadeloar_introducing-casa-the-app-thats-redefining-activity-7183174719280480256-s6lq' },
      { type: 'youtube', url: 'https://www.youtube.com/watch?v=ELdW2YTQyUo' },
    ],
  },
  {
    id: 'mummy', n: '03', name: 'Mummy Excavation',
    kind: 'Web — research tooling',
    year: '2023',
    role: 'Engineer',
    stack: ['C#', '.NET', 'Python', 'AWS Lambda', 'PostgreSQL', 'RBAC'],
    blurb: 'A user-friendly interface to manage the immense dataset of the Fag el-Gamous mummy excavation site.',
    detail: 'An RBAC system lets admins assign roles and gate features. Researchers can run machine learning models to predict target variables of mummy burials.',
    links: [
      { type: 'github', url: 'https://github.com/brandonjacobs1/fag-el-gamous' },
      { type: 'youtube', url: 'https://youtu.be/OSjTVpi7zZc' },
      { type: 'pdf', url: '/files/FagelGamous.pdf' },
    ],
  },
  {
    id: 'kidney', n: '04', name: 'Kidney2 Nutrient Tracker',
    kind: 'Web — health',
    year: '2023',
    role: 'Engineer',
    stack: ['JavaScript', 'Python', 'Django', 'PostgreSQL', 'HTML', 'CSS'],
    blurb: 'A web app that helps people with chronic kidney disease track their nutrient intake and manage their health.',
    detail: 'Includes authentication, third-party API integration, and food suggestions based on user metrics.',
    links: [
      { type: 'github', url: 'https://github.com/colbyjacobjensen/INTEX' },
      { type: 'youtube', url: 'https://youtu.be/oW7gStoECqY' },
      { type: 'pdf', url: '/files/Kidney2.pdf' },
    ],
  },
];

export const READING = {
  now: [
    { t: '1776', a: 'David McCullough' },
    { t: 'Make Something Wonderful', a: 'Steve Jobs' },
  ],
  recent: [
    { t: 'Shoe Dog', a: 'Phil Knight' },
    { t: 'The Happiness Advantage', a: 'Shawn Achor' },
    { t: 'The Count of Monte Cristo', a: 'Alexandre Dumas' },
    { t: 'Unbroken', a: 'Laura Hillenbrand' },
  ] as Array<{ t: string; a: string; rating?: number }>,
};

export const CV_DATA = [
  {
    period: 'Sep 2025 —',
    title: 'Product Engineer',
    org: 'Contatta',
    location: 'Scottsdale, AZ',
    link: 'https://contatta.com',
    notes: [
      'Leading 0→1 product engineering with AI-assisted tools (Claude Code, Cursor) to move from design to production.',
      'Shipping user-focused features across product, UX/UI, and engineering.',
    ],
  },
  {
    period: 'Jan 2025 — Jul 2025',
    title: 'Software Engineer',
    org: 'Stax.ai',
    location: 'Scottsdale, AZ',
    link: 'https://stax.ai',
    notes: [
      'Architected secure financial workflows and API integrations that automated complex regulatory requirements.',
    ],
  },
  {
    period: 'Jun 2024 — Oct 2024',
    title: 'Software Engineer',
    org: 'Affinitiv',
    location: 'Remote (Provo, UT)',
    link: 'https://affinitiv.com',
    notes: [
      'Modularized the Angular codebase to increase rendering speeds by 11%.',
      'Automated build and deploy with GitHub Actions for a 23% efficiency gain.',
    ],
  },
  {
    period: 'Feb 2024 — Sep 2024',
    title: 'Founding Software Engineer',
    org: 'EYARC Experience',
    location: 'Provo, UT',
    link: 'https://experience.eyarc.site',
    notes: [
      '0→1 global learning platform (React, Next.js, Django) projected to scale to 100,000+ students.',
      'Owned the full lifecycle — Figma UX, Supabase architecture, AWS deployment.',
    ],
  },
  {
    period: 'Apr 2022 — Feb 2024',
    title: 'Full Stack Developer',
    org: 'The Church of Jesus Christ of Latter-day Saints',
    location: 'Provo, UT',
    link: 'https://churchofjesuschrist.org',
    notes: [
      'Built group and content-sharing features for 54,000+ users (Angular, AWS).',
      'Led a chatbot prompt generator that boosted engagement 30%.',
    ],
  },
  {
    period: 'Jan 2022 — Aug 2022',
    title: 'Product Engineer',
    org: 'invent.me',
    location: 'Provo, UT',
    notes: [
      'Designed and prototyped an app pitched to the CEO of Angel Studios to seek project funding.',
    ],
  },
  {
    period: 'Aug 2023 — Dec 2024',
    title: 'M.S., Management Information Systems',
    org: 'BYU Marriott School of Business',
    location: 'Provo, UT',
  },
  {
    period: 'Aug 2020 — Dec 2023',
    title: 'B.S., Information Systems',
    org: 'BYU Marriott School of Business',
    location: 'Provo, UT',
  },
];

export const CONTACT = {
  email: 'cade.loar@gmail.com',
  socials: [
    { label: 'GitHub', handle: '@ctloar', href: 'https://github.com/ctloar' },
    { label: 'LinkedIn', handle: 'in/cadeloar', href: 'https://www.linkedin.com/in/cadeloar/' },
  ],
};
