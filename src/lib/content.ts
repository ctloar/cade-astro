export const TAGLINES = [
  'exploring the intersection of business and technology.',
  'building tools that make small teams feel large.',
  'shipping product, sketching balance sheets.',
  'writing software, reading 10-Ks.',
];

export const ABOUT = [
  "I'm a product engineer who sits between the spreadsheet and the codebase. I started in finance, taught myself to build, and now spend my days turning operator problems into software that ships.",
  "My favorite work happens at the seams — where a workflow that someone manages in a Notion doc and three Slack threads quietly becomes a product. I care about taste, speed, and the kind of detail you only notice when it's missing.",
  "Currently based in New York. Open to interesting conversations about fintech, internal tools, and anything where a thoughtful interface beats a heavier process.",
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
    { t: 'Working', a: 'Robert A. Caro' },
    { t: 'The Power Broker', a: 'Robert A. Caro' },
  ],
  recent: [
    { t: 'The Most Important Thing', a: 'Howard Marks', rating: 5 },
    { t: 'How to Live', a: 'Sarah Bakewell', rating: 5 },
    { t: 'Skunk Works', a: 'Ben Rich', rating: 4 },
    { t: 'Working in Public', a: 'Nadia Eghbal', rating: 5 },
    { t: 'The Information', a: 'James Gleick', rating: 4 },
    { t: 'Seeing Like a State', a: 'James C. Scott', rating: 5 },
    { t: 'A Pattern Language', a: 'Christopher Alexander', rating: 5 },
    { t: 'The Soul of a New Machine', a: 'Tracy Kidder', rating: 4 },
  ],
};

export const CV_DATA = [
  {
    period: 'Sep 2025 —',
    title: 'Full Stack Software Engineer',
    org: 'Contatta',
    location: 'Scottsdale, AZ',
    link: 'https://contatta.com',
  },
  {
    period: 'Jan 2025 — Jul 2025',
    title: 'Software Engineer',
    org: 'STAX.AI',
    location: 'Scottsdale, AZ',
    link: 'https://stax.ai',
  },
  {
    period: 'Jun 2024 — Oct 2024',
    title: 'Full Stack Software Engineer',
    org: 'Affinitiv, Inc',
    location: 'Remote (Provo, UT)',
    link: 'https://affinitiv.com',
  },
  {
    period: 'Feb 2024 — Aug 2024',
    title: 'Founding Software Engineer',
    org: 'EYARC Experience',
    location: 'Provo, UT',
    link: 'https://experience.eyarc.site',
  },
  {
    period: 'Apr 2022 — Feb 2024',
    title: 'Full Stack Software Developer',
    org: 'The Church of Jesus Christ of Latter-day Saints',
    location: 'Provo, UT',
    link: 'https://churchofjesuschrist.org',
  },
];

export const CONTACT = {
  email: 'cade@cadeloar.com',
  socials: [
    { label: 'GitHub',   handle: '@ctloar',     href: 'https://github.com/ctloar' },
    { label: 'LinkedIn', handle: 'in/cadeloar', href: 'https://www.linkedin.com/in/cadeloar/' },
  ],
};
