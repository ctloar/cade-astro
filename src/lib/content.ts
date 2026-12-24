export const INTRO =
  "Product engineer at Contatta in Phoenix. I build new products from the first sketch to production, and write about what I'm reading and learning.";

export const ABOUT = {
  lead: 'I work where engineering, product and design meet, turning business goals into products people find easy to use.',
  body: "I have a master's and a bachelor's in Information Systems from BYU. Over the last few years I've shipped web and mobile products on AWS and GCP, at teams from startups to large organisations. Right now I'm a product engineer at Contatta, using AI-assisted tools to move quickly from design to production.",
};

export type Essay = {
  slug: string;
  title: string;
  date: string;
  read: string;
  tags: string[];
  excerpt: string;
  body: string;
};

export const ESSAYS: Essay[] = [
  {
    slug: 'the-happiness-advantage',
    title: 'The Happiness Advantage by Shawn Achor',
    date: 'Sep 2025', read: '2 min',
    tags: ['book review'],
    excerpt:
      'Just finished reading The Happiness Advantage by Shawn Achor, and it gave me a whole new perspective on success, motivation, and resilience. This article shares a few insights that really stuck with me.',
    body: `
      <blockquote>"Happiness is the precursor to success, not merely the result..."</blockquote>
      <p>Just finished reading <em>The Happiness Advantage</em> by <strong>Shawn Achor</strong>, and it gave me a whole new perspective on success, motivation, and resilience. Here are a few insights that really stuck with me:</p>
      <h4>Key Insights</h4>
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
  {
    slug: 'experiences-at-stax',
    title: 'My Experiences at Stax',
    date: 'Aug 2025', read: '2 min',
    tags: ['software engineering', 'teamwork', 'career'],
    excerpt:
      "Working at a startup was the most fulfilling thing I could've done fresh out of college. I learned a ton about working in cross-functional teams and building features that drive value for customers.",
    body: `
      <h4>Reflections on My Time at STAX AI</h4>
      <p>Although my time at <strong>STAX AI</strong> was brief, I'm deeply grateful for every second of the journey. The past seven months as a software engineer there brought some of the most challenging yet rewarding experiences of my career so far.</p>
      <p>This role was my first full-time position after graduating college, and I couldn't have asked for a better place to start. Jumping into a startup environment gave me the chance to collaborate closely with product, design, and solutions teams, contributing to meaningful features and improvements from day one.</p>
      <p>One highlight was volunteering to help build a major feature that delivered significant value to our customers. What began as a chance to assist quickly grew into owning a large portion of the project. This experience taught me how to navigate the ups and downs of building technically complex features, integrating technologies like <strong>cloud micro-services, Docker containers, and Go APIs</strong> to create seamless front-end workflows.</p>
      <p>I also learned just as much from the mistakes I made as from the successes. These moments strengthened my skills not only in software engineering but also in <strong>communication, teamwork, and project management</strong>.</p>
      <p>Above all, I'm thankful for the talented colleagues who supported, challenged, and inspired me. My time at STAX AI reinforced my belief in the power of collaboration, innovation, and user-focused design, and I'm excited to carry these lessons into the next chapter of my career.</p>
      <p><em>Big things coming soon...</em></p>
    `,
  },
];

/**
 * A link that closes out a sentence — the prose supplies the lead-in and the
 * template supplies the full stop, so it can never be dropped in mid-thought.
 * Used for outside corroboration and context, which is a different job from
 * the proof-of-work buttons in a project's action row.
 */
export type TrailingLink = { text: string; url: string };

export type ProjectLink = {
  type: string;
  url: string;
  /** Overrides the type's default label — needed when one project has
      two links of the same kind. */
  label?: string;
};

export type Project = {
  id: string;
  n: string;
  name: string;
  kind: string;
  year: string;
  role: string;
  stack: string[];
  blurb: string;
  /** One line for the project list on the home page. */
  summary: string;
  detail: string;
  /**
   * Card thumbnail, served from public/. Must be 16:10 — 810x506 keeps it
   * crisp on retina at the current card width. Omit to fall back to the
   * generated stripe placeholder.
   */
  image?: string;
  /** Describes the image for screen readers. Required whenever image is set. */
  imageAlt?: string;
  /** Shown in the action row in place of links, for work with nothing
      public to point at yet. */
  status?: string;
  /** Closes out the detail paragraph — crediting a sponsor, or pointing at
      outside context. `detail` must read straight into it. */
  detailLink?: TrailingLink;
  links?: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    id: 'loarbudget', n: '01', name: 'LoarBudget',
    summary: 'An iOS app for tracking spending, income and savings goals as a household.',
    image: '/work/loarbudget.jpg',
    imageAlt:
      'Three LoarBudget app screens: monthly spending by category, the transactions in one category, and income received against what is expected, with last month\'s leftover.',
    kind: 'Mobile — personal finance',
    year: '2026',
    role: 'Design & engineering',
    stack: ['SwiftUI', 'Swift', 'Supabase', 'PostgreSQL', 'TypeScript', 'Plaid'],
    blurb: 'A budgeting app for two people sharing one budget. It connects to your banks, sorts spending into categories, and shows whether the month is on pace.',
    detail: 'Transactions sync through Plaid, and only high-confidence categories are applied automatically; the rest wait for review. When a month ends with money left over, the app offers to put it toward a savings goal. I built it for my own household, so the screens here use sample data.',
  },
  {
    id: 'cookbooks', n: '02', name: 'Cookbooks',
    summary: 'Turns the recipes you pick for the week into one shopping list.',
    image: '/work/cookbooks.jpg',
    imageAlt:
      'Three Cookbooks app screens: a cookbook of weeknight recipes with a week builder, a consolidated ingredient list, and a recipe detail page.',
    kind: 'Mobile — meal planning',
    year: '2026',
    role: 'Design & engineering',
    status: 'In progress',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'TanStack Query'],
    blurb: 'A cookbook that plans your week — save recipes, pick what you are cooking, and get one shopping list instead of five.',
    detail: 'Ingredient names and units are normalised so the same item across different recipes collapses into a single line, without ever converting across measurement systems. Grocery checkout is designed but not yet built.',
  },
  {
    id: 'eyarc', n: '03', name: 'EYARC Experience',
    summary: 'Founding engineer on a learning platform for accounting students.',
    image: '/work/eyarc.jpg',
    imageAlt:
      'The EYARC Experience assignment catalog in a browser, showing searchable accounting assignments tagged by skill.',
    kind: 'EdTech — LMS platform',
    year: '2024',
    role: 'Founding engineer',
    stack: ['React', 'TypeScript', 'Python', 'Django', 'Supabase', 'AWS'],
    blurb: 'Founding engineer on an LMS platform that helps accounting students leverage AI to learn accounting concepts.',
    detail: 'Helped build the MVP from the ground up and launch to hundreds of students. I no longer work on it, but it is still active and run by an awesome team.',
    links: [
      { type: 'site', url: 'https://experience.eyarc.site' },
      { type: 'article', url: 'https://marriott.byu.edu/stories/student-experiences/building-an-educational-platform-one-module-at-a-time' },
      {
        type: 'video',
        label: 'Student demo',
        url: 'https://eyarc-lab-static-files.s3.us-west-1.amazonaws.com/static/LOGOS%26MISC/StudentIntroductionVideo.mp4',
      },
      {
        type: 'video',
        label: 'Instructor demo',
        url: 'https://eyarc-lab-static-files.s3.us-west-1.amazonaws.com/static/LOGOS%26MISC/InstructorIntroductionVideo.mp4',
      },
    ],
  },
  {
    id: 'casa', n: '04', name: 'CASA',
    summary: 'An iOS app that helps students find housing through their friends.',
    image: '/work/casa.jpg',
    imageAlt:
      'Three CASA app screens: the listing feed, a map of Provo with housing and campus pins, and a property page showing tenant ratings.',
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
    id: 'mummy', n: '05', name: 'Mummy Excavation',
    summary: 'Research software for the Fag el-Gamous Excavation Project.',
    image: '/work/mummy.jpg',
    imageAlt:
      'The Fag el-Gamous research site in a browser, introducing the Graeco-Roman necropolis and its publicly explorable burial data.',
    kind: 'Web — research tooling',
    year: '2023',
    role: 'Engineer',
    stack: ['C#', '.NET', 'Python', 'AWS Lambda', 'PostgreSQL', 'RBAC'],
    blurb: 'A user-friendly interface to manage the immense dataset of the Fag el-Gamous mummy excavation site.',
    detail: 'An RBAC system lets admins assign roles and gate features. Researchers can run machine learning models to predict target variables of mummy burials. Built for the American Research Center in Egypt and its',
    detailLink: {
      text: 'Fag el-Gamous Excavation Project',
      url: 'https://arce.org/project/fag-el-gamous-excavation-project/',
    },
    links: [
      { type: 'github', url: 'https://github.com/brandonjacobs1/fag-el-gamous' },
      { type: 'youtube', url: 'https://youtu.be/OSjTVpi7zZc' },
      { type: 'pdf', url: '/files/FagelGamous.pdf' },
    ],
  },
  {
    id: 'kidney', n: '06', name: 'Kidney2 Nutrient Tracker',
    summary: 'Helps people with chronic kidney disease track what they eat.',
    image: '/work/kidney.jpg',
    imageAlt:
      'The Kidney2 dashboard showing a daily food log, sodium warnings, a calorie goal and a macronutrient breakdown chart.',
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
    { t: 'How to Win Friends and Influence People', a: 'Dale Carnegie' },
    { t: 'Make Something Wonderful', a: 'Steve Jobs' },
  ],
  recent: [
    { t: '1776', a: 'David McCullough' },
    { t: 'How Will You Measure Your Life?', a: 'Clayton M. Christensen' },
    { t: 'Shoe Dog', a: 'Phil Knight' },
    { t: 'The Happiness Advantage', a: 'Shawn Achor' },
    { t: 'The Count of Monte Cristo', a: 'Alexandre Dumas' },
    { t: 'Unbroken', a: 'Laura Hillenbrand' },
  ] as Array<{ t: string; a: string; rating?: number }>,
};

/** A plain string, or a claim that ends in a corroborating link. */
export type CVNote = string | { text: string; link: TrailingLink };

export type CVRow = {
  period: string;
  title: string;
  org: string;
  location?: string;
  link?: string;
  notes?: CVNote[];
};

export const CV_DATA: CVRow[] = [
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
      {
        // The MVP is the claim; the changelog only corroborates that it became
        // a real product. Naming the ship year keeps the two separate — it
        // went live a year after this role ended.
        text: 'Built the MVP for Form 5500 filing automation, the workflow that shipped in 2026 as',
        link: {
          text: 'Government Filings',
          url: 'https://feedback.stax.ai/changelog/file-form-5500s-without-leaving-staxai',
        },
      },
      'Architected secure financial workflows and API integrations for retirement plan administration.',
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
