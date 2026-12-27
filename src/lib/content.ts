/**
 * Single source of truth for every string on the site.
 *
 * All copy is transcribed from wubgzer-alemayehu.netlify.app. Only spelling,
 * casing, and chronological ordering were corrected — no claim, date, figure,
 * or description has been added, embellished, or invented.
 */

export type Social = {
  readonly label: string;
  readonly href: string;
  readonly handle: string;
};

export type SkillGroup = {
  readonly id: string;
  readonly title: string;
  readonly items: readonly string[];
};

export type TimelineEntry = {
  readonly id: string;
  /** Splits the resume into Experience and Education; the page timeline shows both together. */
  readonly kind: "work" | "education";
  readonly period: string;
  readonly role: string;
  readonly org: string;
  readonly body: string;
};

export type Project = {
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly summary: string;
  readonly tech: readonly string[];
  /** Absent only for work with no interface to capture. */
  readonly image?: string;
  readonly repo?: string;
  readonly live?: string;
};

export type ArchiveEntry = {
  readonly index: string;
  /** Set only when a case study exists for this repo. */
  readonly slug?: string;
  readonly name: string;
  readonly summary: string;
  readonly language: string;
  readonly repo: string;
  readonly live?: string;
};

export type Certification = {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  /** Month and year, as printed on the certificate. */
  readonly date: string;
  readonly detail: string;
  /** The certificate file under public/certificates. */
  readonly file: string;
  /** The issuer's own verification page, when there is one. */
  readonly verify?: string;
  /** A case study the certificate relates to. */
  readonly slug?: string;
};

export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.wubgzer.dev",
  name: "Wubgzer Alemayehu",
  shortName: "WUBGZER",
  role: "Software Engineer",
  description:
    "Software Engineer, AI Enthusiast, and Cybersecurity Researcher in Addis Ababa. Reinforcement learning for Android security testing at INSA, and BSc Software Engineering at ASTU.",
} as const;

export const PERSON = {
  name: "Wubgzer Alemayehu",
  shortName: "W. Alemayehu",
  email: "wubgzeralemayehu18@gmail.com",
  phone: "+251 986059839",
  phoneHref: "+251986059839",
  location: "Addis Ababa, Ethiopia",
  /** From the ASTU timeline entry. Structured here so the glance band does not re-parse prose. */
  cgpa: "3.80",
  cgpaScale: "4.00",
  timezone: "Africa/Addis_Ababa",
  roles: ["Software Engineer", "AI Enthusiast", "Cybersecurity Researcher", "Full Stack Developer"],
  bio: "Software Engineer, AI Enthusiast, and Cybersecurity Researcher. My work sits at the intersection of AI modeling, secure web systems, and full-stack architecture. I focus on complex computational problems and on accessible user interfaces.",
  facts: [
    { label: "Based in", value: "Addis Ababa, Ethiopia" },
    { label: "Studying", value: "BSc Software Engineering, ASTU" },
    {
      label: "Researching",
      value: "Reinforcement learning, malware analysis, intrusion detection",
    },
  ],
} as const;

export const SOCIALS: readonly Social[] = [
  { label: "GitHub", href: "https://github.com/eyuye0319", handle: "eyuye0319" },
  {
    // Supplied by the site owner. LinkedIn answers automated requests with HTTP
    // 999 whoever asks, so this could not be verified from here — but the slug
    // is well-formed, where the previous one carried a literal space and could
    // not have resolved for anybody.
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/Wubgzer-Alemayehu",
    handle: "Wubgzer Alemayehu",
  },
  { label: "Email", href: `mailto:${PERSON.email}`, handle: PERSON.email },
];

export const NAV = [
  { id: "work", index: "01", label: "Work" },
  { id: "about", index: "02", label: "About" },
  { id: "skills", index: "03", label: "Skills" },
  { id: "experience", index: "04", label: "Experience" },
  { id: "contact", index: "05", label: "Contact" },
] as const;

/**
 * Every entry is backed by a stack already named in PROJECTS, CASE_STUDIES, or
 * ARCHIVE — nothing is claimed that the work does not show. The previous list
 * omitted sixteen technologies that appear in these repositories, including
 * TypeScript, PyTorch, Scikit-learn, FastAPI, Scapy and reinforcement learning,
 * which is the job title. Git was the only entry with nothing behind it; it is
 * a baseline rather than a skill, so it is gone.
 *
 * Ordered by what actually distinguishes the work. No technology repeats across
 * groups — languages are named once, in their own group.
 */
export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: "ai-security",
    title: "AI & Security",
    items: [
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "Reinforcement Learning",
      "MobSF",
      "Frida",
      "Scapy",
    ],
  },
  {
    id: "backend",
    title: "Backend & Data",
    items: [
      "FastAPI",
      "Spring Boot",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MySQL",
      "Redis",
      "SQLite",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    items: ["React", "Tailwind CSS", "Bootstrap", "HTML", "CSS", "Android"],
  },
  {
    id: "languages",
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "PHP"],
  },
];

/**
 * Named rather than reached for as TIMELINE[0], so the glance band gets a
 * definitely-defined entry instead of an index the compiler cannot narrow.
 */
export const CURRENT_ROLE: TimelineEntry = {
  id: "insa-rl",
  kind: "work",
  period: "Jun 2026 — Present",
  role: "RL Engine Trainer",
  org: "INSA (Information Network Security Administration)",
  body: "Currently contributing as part of a multidisciplinary team to a one-year AI-powered Android Security Testing Platform at INSA. My primary responsibility is developing and training Reinforcement Learning (RL) agents in Python to improve automated Android security testing and intelligent vulnerability analysis. I collaborate with team members on integrating AI techniques with Android security tools, and I will continue contributing remotely while completing my Software Engineering degree at ASTU.",
};

/** Newest first. The source site listed Feb 2025 above Jun 2025; corrected. */
export const TIMELINE: readonly TimelineEntry[] = [
  CURRENT_ROLE,
  {
    id: "insa-intern",
    kind: "work",
    period: "Jun 2025 — Sep 2025",
    role: "Internship",
    org: "INSA (Information Network Security Administration)",
    body: "Contributed to the design and development of a modern knowledge management system (KMS) during my internship at INSA. Built a responsive and user-friendly interface while collaborating with a multidisciplinary team to enhance document management and organizational knowledge sharing.",
  },
  {
    id: "travel",
    kind: "work",
    period: "Feb 2025 — Apr 2025",
    role: "Frontend Developer",
    org: "Travel & Leisure Systems Project",
    body: "Engineered a highly responsive, end-to-end trip reservation engine. Developed the secure customer scheduling engine, payment gateway integrations, and comprehensive dashboard for ticket issuance.",
  },
  {
    id: "astu",
    kind: "education",
    period: "Feb 2022/2023 — Present",
    role: "Bachelor of Science in Software Engineering",
    org: "Adama Science and Technology University (ASTU)",
    body: "Pursuing a Bachelor's degree in Software Engineering with a CGPA of 3.80/4.00. Throughout my studies, I have developed strong expertise in software engineering principles, artificial intelligence, machine learning, system design and architecture, and mobile application development. I am passionate about building intelligent, secure, and impactful software solutions that address real-world challenges.",
  },
];

/**
 * Shown on the resume only, not the main page, by the owner's choice.
 * Transcribed from the certificates themselves, newest first. Each links to
 * its own file, and to the issuer's verification page where one exists. The
 * wording describes what the certificate is — completion or participation —
 * rather than repeating the certificate's own praise.
 */
export const CERTIFICATIONS: readonly Certification[] = [
  {
    id: "bruh-enat-hackathon",
    title: "BRUH-Enat Women's Tech Innovation Hackathon 2026",
    issuer: "BRUH-Enat with ALX Ethiopia, MInT, UN Women Ethiopia and Enat Bank",
    date: "Dec 2026",
    detail:
      "Certificate of participation. Technology against gender-based violence in Ethiopia; the hackathon where Kelela was built.",
    file: "/certificates/bruh-enat-hackathon-2026.jpg",
    slug: "kelela",
  },
  {
    id: "cveinai",
    title: "Exploring Artificial Intelligence from African and European Perspectives",
    issuer: "University of Padova — Critical Virtual Exchange in AI (CVEinAI), Erasmus+",
    date: "Dec 2026",
    detail:
      "Five-week course, October to November 2026: AI foundations and applications, ethics and bias, AI power and trust in society, and responsible AI design. Certificate ID P9ESLYcUAs.",
    file: "/certificates/cveinai-unipd-2026.jpg",
    verify: "https://elearning.unipd.it/dlm/mod/customcert/verify_certificate.php?contextid=706938",
  },
  {
    id: "elevate-skill",
    title: "Industry-Ready Web Development Expert",
    issuer: "Elevate Skill PLC",
    date: "May 2026",
    detail: "Program completion in full-stack web development: frontend, backend and databases.",
    file: "/certificates/elevate-skill-web-development-2026.jpg",
  },
];

/**
 * Research, not a product — there is no interface to screenshot, so it is
 * presented as a row after the featured projects rather than squeezed into the
 * image grid with a stand-in picture. The name is kept from when it led the list.
 */
export const LEAD_PROJECT: Project = {
  slug: "malware-analysis",
  index: "09",
  title: "DDDQN for Android Security Testing",
  summary:
    "A Double Dueling Deep Q-Network trained to explore Android applications for security testing, evaluated against a mock environment ahead of integration with real Android and MobSF data.",
  tech: ["Python", "Reinforcement Learning", "MobSF", "Frida"],
  repo: "https://github.com/eyuye0319/DDDQN-Android-Security",
};

/**
 * Every entry is a repository that exists, deploys, and has been screenshotted
 * from its own live deployment (ChatGPT Clone, ZemaHub and Kelela on
 * 2026-12-20, the rest on 2026-08-23). The ChatGPT Clone image is the owner's
 * own screenshot of a signed-in chat in the light theme, and Wubgzer Todo's is
 * the owner's light-theme screenshot too; both are extended with the app's own
 * background to fit 16:10. Summaries are the repository descriptions and READMEs, lightly
 * trimmed — not written here.
 *
 * The order is the owner's: ChatGPT Clone, ZemaHub, Kelela, Teklehaymanot,
 * Evangadi Forum, AegisSec, Wubgzer Todo, Netflix Clone. Avenora and Pixel
 * Company moved to the archive. Evangadi Forum and Netflix Clone are Evangadi
 * Tech Academy projects; their images are the owner's own screenshots. The
 * Forum's live site is the owner's own Vercel deployment. Netflix Clone is hosted on
 * Cloudflare Pages, kept apart from the Vercel account that serves this site.
 * A card with no live site links to its source instead.
 *
 * Travel Booking System, Cafe Mobile App and Concert Ticket System used to sit
 * at the top of this list, illustrated with stock photography and linking to
 * nothing. No repository matches any of them. They are out until there is
 * something to point at.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: "chatgpt-clone",
    index: "01",
    title: "ChatGPT Clone",
    summary:
      "AI chat assistant for programming and IT questions, with multiple chats, chat history, file attachments, streaming answers and a Node.js, Express and MySQL backend on the Gemini API.",
    tech: ["React", "Node.js", "Express", "MySQL", "Gemini API"],
    image: "/images/projects/chatgpt-clone-light.jpg",
    repo: "https://github.com/eyuye0319/chatgpt-clone-project",
    live: "https://chatgpt-clone-evangadi.vercel.app",
  },
  {
    slug: "zemahub",
    index: "02",
    title: "ZemaHub",
    summary:
      "Bilingual Amharic and English platform for discovering and streaming Ethiopian Orthodox mezmur and spiritual films, with a church calendar, lyrics, accounts and a Gemini assistant that answers by text or voice.",
    tech: ["TypeScript", "React", "Express", "MongoDB", "Gemini API"],
    image: "/images/projects/zemahub.jpg",
    repo: "https://github.com/eyuye0319/zemahub",
    live: "https://zemahub-orthodox.onrender.com",
  },
  {
    slug: "kelela",
    index: "03",
    title: "Kelela — GBV Reporting and Survivor Support",
    summary:
      "AI-powered gender-based violence reporting and survivor support platform for Ethiopia: anonymous reporting, one-tap SOS, multilingual Kelela AI in English, Amharic, Afaan Oromoo and Tigrinya, and One-Stop Center coordination.",
    tech: ["React", "Node.js", "Express", "Tailwind CSS", "Gemini API"],
    image: "/images/projects/kelela.jpg",
    repo: "https://github.com/eyuye0319/Nexorithm",
    live: "https://kelela-nexorithm.vercel.app",
  },
  {
    slug: "school-management",
    index: "04",
    title: "Teklehaymanot School Management",
    summary:
      "Enterprise school platform with role-based access, academic administration, attendance, grading, finance, library management and analytics.",
    tech: ["TypeScript", "React", "Node.js", "Express"],
    image: "/images/projects/school-management.jpg",
    repo: "https://github.com/eyuye0319/Teklehaymanot-School-Mgmt-System",
    live: "https://teklehaymanot-school-mgmt-system.vercel.app",
  },
  {
    slug: "evangadi-forum",
    index: "05",
    title: "Evangadi Forum",
    summary:
      "AI-powered community forum built at Evangadi Tech Academy: questions and answers with Gemini semantic search, an AI question coach and answer evaluator, and a course-PDF knowledge base that answers with citations.",
    tech: ["React", "Node.js", "Express", "MySQL", "Gemini API"],
    image: "/images/projects/evangadi-forum.jpg",
    repo: "https://github.com/eyuye0319/Evangadi_Forum",
    live: "https://evangadi-forum-wubgzer.vercel.app",
  },
  {
    slug: "aegissec-nids",
    index: "06",
    title: "AegisSec — AI Network Intrusion Detection",
    summary:
      "Detection and response platform combining machine learning, reinforcement learning, FastAPI, React and Gemini to analyse threats in real time.",
    tech: ["TypeScript", "FastAPI", "PyTorch", "Scikit-learn", "React"],
    image: "/images/projects/aegissec.jpg",
    repo: "https://github.com/eyuye0319/AI--Security--Netwok--Detection-System",
    live: "https://ai-security-netwok-detection-system.vercel.app",
  },
  {
    slug: "todo-app",
    index: "07",
    title: "Wubgzer Todo",
    summary:
      "Task manager with priority handling, category tagging, due dates, analytics dashboards, search and filtering, and persistent local storage.",
    tech: ["TypeScript", "React", "Tailwind CSS"],
    image: "/images/projects/todo-app-light.jpg",
    repo: "https://github.com/eyuye0319/wubgzer-todo-app",
    live: "https://wubgzer-todo-app.vercel.app",
  },
  {
    slug: "netflix-clone",
    index: "08",
    title: "Netflix Clone",
    summary:
      "Group project at Evangadi Tech Academy: a responsive movie-browsing interface on the TMDB API, with category sliders, YouTube trailers, search, and a My List saved in the browser.",
    tech: ["React", "Vite", "JavaScript", "Axios", "TMDB API"],
    image: "/images/projects/netflix-clone.jpg",
    repo: "https://github.com/eyuye0319/netflix-clone",
    live: "https://wubgzer-movie.pages.dev",
  },
];

/**
 * Public repositories that carry a real description, read from the GitHub API
 * on 2026-08-23. Stubs and empty repos are deliberately excluded, and anything
 * already featured above is not repeated here. Avenora and Pixel Company were
 * featured until 2026-12-20 and lead the list, with their live sites kept.
 */
export const ARCHIVE: readonly ArchiveEntry[] = [
  {
    index: "10",
    name: "Avenora Pharmaceuticals",
    summary:
      "Pharmaceutical platform covering retail pharmacy services, medicine management, international export, wholesale supply and regulatory compliance.",
    language: "TypeScript",
    repo: "https://github.com/eyuye0319/Avenora-Website",
    live: "https://avenora-pharmaceuticals-pharmacy.vercel.app",
  },
  {
    index: "11",
    name: "Pixel Company",
    summary:
      "Digital agency website covering web development, branding, digital marketing and creative business services.",
    language: "JavaScript",
    repo: "https://github.com/eyuye0319/pixel-copmany",
    live: "https://pixel-copmany.vercel.app",
  },
  {
    index: "12",
    slug: "campus-bite",
    name: "Campus Bite",
    summary:
      "Campus food ordering and delivery platform connecting students, staff and local restaurants through digital menus, ordering and order tracking.",
    language: "PHP",
    repo: "https://github.com/eyuye0319/campus--bite--project",
    live: "https://wubgzercampusbite.netlify.app",
  },
  {
    index: "13",
    name: "Knowledge Management System",
    summary:
      "Knowledge management system built during the INSA internship — document management and organisational knowledge sharing behind a responsive interface.",
    language: "TypeScript",
    repo: "https://github.com/eyuye0319/KMS",
  },
  {
    index: "14",
    name: "WA Paper Bag Website",
    summary:
      "Responsive site for a paper bag manufacturer, showcasing eco-friendly packaging products, services and brand identity.",
    language: "TypeScript",
    repo: "https://github.com/eyuye0319/WA-Paper--Bag-Website",
  },
  {
    index: "15",
    name: "Python Slot Machine",
    summary:
      "Console slot machine with betting, paylines, symbol matching, winnings and balance management.",
    language: "Python",
    repo: "https://github.com/eyuye0319/python-slot-machine",
  },
];

export type CaseStudy = {
  readonly slug: string;
  readonly title: string;
  readonly role: string;
  readonly period: string;
  readonly stack: readonly string[];
  readonly problem: string;
  readonly approach: string;
  readonly decisions: readonly { readonly title: string; readonly body: string }[];
  readonly outcome: string;
  readonly repo?: string;
  readonly live?: string;
};

/**
 * Written from what the repositories themselves document — READMEs, the GitHub
 * repository description, and the committed source layout, read on 2026-08-23
 * (ChatGPT Clone, ZemaHub and Kelela on 2026-12-20; Evangadi Forum and Netflix
 * Clone on 2026-12-27, where the role names only the owner's own commits). Nothing here is estimated or embellished. Where a project has no
 * measured result yet, the outcome says so rather than inventing a figure.
 */
export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: "chatgpt-clone",
    title: "ChatGPT Clone",
    role: "Full-stack",
    period: "2026",
    stack: ["Node.js", "Express", "MySQL", "Gemini API", "React", "Vite"],
    problem:
      "Built for an Evangadi Education assignment: a ChatGPT-style app, from the React interface to the API and database behind it. A chat interface needs an API that stores conversations, calls a language model, and keeps each user's chats private — and this assistant had to stay on topic, answering programming, software engineering, computer science and IT questions only.",
    approach:
      "A Node.js and Express API split into routes, controllers, models and services, over MySQL. The Gemini service carries the system instruction that keeps answers on topic, and answers stream to the browser piece by piece. On top of the core chat the backend supports multiple chats, projects, file attachments, message versions for edit and regenerate, archived chats, read-only shared links, and accounts.",
    decisions: [
      {
        title: "Guests can chat before signing up",
        body: "Like ChatGPT, the app opens straight on the chat. A guest's conversation stays in the browser tab, and signing up saves it into the new account. Guests are limited to 20 questions per hour per IP.",
      },
      {
        title: "Credentials are never stored in readable form",
        body: "Passwords are stored as scrypt hashes and login tokens as SHA-256 hashes. Repeated wrong passwords are blocked for 15 minutes, and a password reset link works once, for 30 minutes.",
      },
      {
        title: "Schema changes as numbered migrations",
        body: "Each feature that changed the database — chats, attachments, projects, versions, archive and sharing — shipped as its own migration, so an existing database upgrades without losing messages.",
      },
      {
        title: "Tests that check users are isolated",
        body: "The API smoke tests sign up throwaway accounts and confirm one user cannot see or change another's chats, projects or files, then delete their accounts so a run leaves nothing behind.",
      },
    ],
    outcome:
      "Deployed on free plans: the React frontend on Vercel, the Express API on Render and the database on TiDB Cloud, with every push to main redeploying.",
    repo: "https://github.com/eyuye0319/chatgpt-clone-project",
    live: "https://chatgpt-clone-evangadi.vercel.app",
  },
  {
    slug: "zemahub",
    title: "ZemaHub",
    role: "Full-stack",
    period: "2026",
    stack: ["TypeScript", "React", "Vite", "Express", "MongoDB", "Gemini API"],
    problem:
      "Ethiopian Orthodox Tewahedo mezmur, St. Yared chants and spiritual films are spread across YouTube channels with titles mostly in Amharic, and there is no single place to search them by feast, singer or language. ZemaHub collects them into one bilingual catalog for discovering, streaming and preserving them.",
    approach:
      "A React and Vite front end over an Express REST API, with runtime data in MongoDB. Each catalog entry links to a real YouTube upload with Amharic and English titles and descriptions, credited to its source channel. The site adds a church calendar, lyrics, favourites, accounts, comments, sharing, and an AI assistant powered by Google Gemini.",
    decisions: [
      {
        title: "Today in the church calendar",
        body: "The home page shows today's Ethiopian date, the feast or monthly commemoration, the fast being kept and a countdown to the next major feast, with mezmur and films that fit the day. Fasika and the feasts that depend on it are calculated for every year, from data kept in one file so it can be checked and corrected.",
      },
      {
        title: "Lyrics are never generated",
        body: "Mezmur carry their real lyrics, added by admins. The assistant can name the mezmur a quoted line comes from, but it does not write lyrics of its own.",
      },
      {
        title: "An assistant that recommends from the catalog",
        body: "The Gemini assistant answers in Amharic or English, typed or spoken, and returns mezmur and films from the catalog as playable cards. The key stays on the server, and rate limits per visitor and per site keep it inside the free quota.",
      },
      {
        title: "AI drafts, admins decide",
        body: "In the admin dashboard, pasting a YouTube link shows the video's real title and channel and warns about duplicates. Fill in with AI drafts the bilingual entry for the admin to check, and flags videos that may not be Orthodox content.",
      },
    ],
    outcome:
      "Live on Render with MongoDB Atlas, holding 47 mezmur and 25 spiritual films. It installs as an app and keeps working on a weak connection. An Android app in Expo shares the same API and is paused until device testing is possible.",
    repo: "https://github.com/eyuye0319/zemahub",
    live: "https://zemahub-orthodox.onrender.com",
  },
  {
    slug: "kelela",
    title: "Kelela — GBV Reporting and Survivor Support",
    role: "Full-stack, sole developer for Team NEXORITHM at the BRUH-ENAT Women's Tech Innovation Hackathon",
    period: "2026",
    stack: ["React 19", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Gemini API"],
    problem:
      "A woman facing gender-based violence in Ethiopia may need legal, medical, psychological or protection support, but reporting can feel unsafe: she may not want to give her name, may have no time to type, and may not want every office to read her story. Kelela — ከለላ, shelter or protection in Amharic — is a platform where she can report, get help and track her case on her own terms.",
    approach:
      "A React 19 front end over a Node.js and Express REST API on PostgreSQL. A survivor reports on one short page, with or without her name, attaches evidence, and chooses which kinds of support she wants. She receives a reference number and a private tracking code, can send a one-tap SOS, and can talk to Kelela AI in English, Amharic, Afaan Oromoo or Tigrinya. A One-Stop Center coordinator and separate legal, healthcare and psychological consoles handle the case.",
    decisions: [
      {
        title: "The server decides who sees what",
        body: "Roles come from the database session on every request, never from the browser. A department sees the narrative only if she agreed to share it with that department, and a user who may not see a record gets a 404, so they cannot learn it exists.",
      },
      {
        title: "Evidence is encrypted and never downloadable",
        body: "Files are checked by content, encrypted at rest with AES-256-GCM, and viewed through 60-second single-use tokens tied to the viewer, with a watermark. No download or export endpoint exists.",
      },
      {
        title: "An SOS that needs no typing",
        body: "One tap starts a 3-second countdown she can cancel, then alerts the coordinator at once. Location is attached only if she allows it. The interface states plainly that Kelela is not an emergency dispatch service.",
      },
      {
        title: "An AI that does not invent",
        body: "Every Kelela AI request goes through the backend. Legal answers draw only on imported legal texts that a Legal admin has approved; without a matching source, legal claims are removed. It never diagnoses or prescribes, strips contact details before anything reaches the provider, and deletes conversations after 30 days.",
      },
      {
        title: "A quick exit",
        body: "An eye icon, or Esc pressed twice, leaves the site at once, replaces the page so Back does not return to Kelela, and clears session storage.",
      },
    ],
    outcome:
      "Deployed, with the core platform — reporting, tracking, SOS, consoles, audit trail and evidence — covered by backend tests and browser checks, and Gemini connected and tested live. Translations, health content and legal texts are marked as awaiting native-speaker, professional and legal review, and the support directory holds demo entries only.",
    repo: "https://github.com/eyuye0319/Nexorithm",
    live: "https://kelela-nexorithm.vercel.app",
  },
  {
    slug: "evangadi-forum",
    title: "Evangadi Forum — AI-Powered Community Forum",
    role: "Full-stack, team project at Evangadi Tech Academy. I built the question list API, the AI answers over course PDFs, and the admin console.",
    period: "2026",
    stack: ["React", "Node.js", "Express", "MySQL", "Gemini API"],
    problem:
      'Students in an Evangadi Tech cohort need one place to ask questions and get answers. They also need a way to find out whether the same question was already asked, and to ask about their own course material. Beginners often write questions like "my code doesn\'t work", which are hard to answer.',
    approach:
      "A React front end over a Node.js and Express API on MySQL. Questions get Gemini embeddings, so search works by meaning as well as keywords. Gemini also coaches a question draft before it is posted and checks whether an answer fits the question. Students can upload course PDFs and ask questions about them. The team split the work into numbered tasks, each delivered on its own feature branch through a pull request.",
    decisions: [
      {
        title: "Answers come from the student's own PDF, with citations",
        body: "I built the endpoint that answers a question from an uploaded course PDF. It finds the most relevant passages, sends only those to Gemini, and returns the answer with the passages it cited. When the PDF does not contain the answer, it says so instead of guessing. The context sent is capped at 8,000 characters, the request times out after 20 seconds and is retried once.",
      },
      {
        title: "Uploaded text cannot give the AI instructions",
        body: "Each passage is wrapped in delimiters, and the prompt tells Gemini to treat that text as material, not as instructions. Tests check the delimiters and the context limit.",
      },
      {
        title: "An admin console with three roles",
        body: "I built the admin console, backend and frontend, with the roles user, moderator and super admin. It covers platform statistics, a 14-day activity chart, member search, suspension, and removing questions and answers. The role and suspension status are read from the database on every request, so a change takes effect at once, even for someone already signed in.",
      },
      {
        title: "Safety rules enforced on the server",
        body: "Staff can suspend only members with a lower role, nobody can change their own role, and the last super admin can never be demoted. Every staff action is written to an audit log in the same database transaction as the change itself.",
      },
    ],
    outcome:
      "Deployed on my own Vercel account, with the Express API on Render. My parts are covered by tests: the question list endpoint, the PDF answer endpoint, and the admin permission rules and route access.",
    repo: "https://github.com/eyuye0319/Evangadi_Forum",
    live: "https://evangadi-forum-wubgzer.vercel.app",
  },
  {
    slug: "netflix-clone",
    title: "Netflix Clone",
    role: "Frontend, one of a 12-member team at Evangadi Tech Academy. I added the tests, CI, error recovery, accessibility and performance fixes, and deployed it.",
    period: "2026",
    stack: ["React", "Vite", "JavaScript", "Axios", "TMDB API", "Vitest"],
    problem:
      "A bootcamp group project: a movie-browsing interface in the style of a streaming site, built on the TMDB API by a team of 12 working through feature branches and pull requests. Once the features were in, the app still had no tests and no automatic checks. One bad API response could blank the whole page, and phones downloaded images far larger than they needed.",
    approach:
      "A React and Vite single-page app. Category sliders load from TMDB in parallel, the Play button opens YouTube trailers, there is search, and a My List is saved in the browser. My part was making it reliable: a test runner, checks on every pull request, recovery from errors, accessibility and image sizes.",
    decisions: [
      {
        title: "A broken component no longer blanks the app",
        body: "An error boundary wraps the page content, inside the layout, so the header and footer stay usable and a Try again button reloads just that part. It resets when the user moves to another page.",
      },
      {
        title: "Retry one row, not the whole page",
        body: "A failed row used to reload all eight rows on the home page and throw away the seven that had loaded. Now Retry reloads only the row that failed.",
      },
      {
        title: "Images sized for the device",
        body: "Every card requested a 500-pixel-wide image, even on a phone where a card is about 160 pixels wide. Cards now offer three sizes, and the browser picks the one that fits the screen.",
      },
      {
        title: "Checks on every pull request",
        body: "I added Vitest with tests for the movie display helpers, and a GitHub Actions workflow that runs lint, the tests and a production build on every pull request. The build fails on purpose when the TMDB key is missing, so the site can never go live with no movies.",
      },
      {
        title: "Usable without a mouse",
        body: "The card preview is now a real button, so it works from the keyboard, and the app respects the reduced-motion setting.",
      },
    ],
    outcome:
      "Deployed on Cloudflare Pages, with lint, tests and a production build running on every pull request. The first deployments used the real Netflix logo and links: Netlify suspended the account and Google marked the next one as a dangerous site. I rebranded the deployed site as Wubgzer Movies, with its own logo and no Netflix links, and it is live again. There are no user accounts: My List is stored in the browser.",
    repo: "https://github.com/eyuye0319/netflix-clone",
    live: "https://wubgzer-movie.pages.dev",
  },
  {
    slug: "malware-analysis",
    title: "DDDQN for Android Security Testing",
    role: "RL Engine Trainer, INSA",
    period: "Jun 2026 — Present",
    stack: ["Python", "Reinforcement Learning", "MobSF", "Frida"],
    problem:
      "Automated Android security testing explores an application by choosing actions — which screen to open, which input to fuzz, which hook to place. A fixed script explores the same shallow path every run. The question is whether an agent can learn an exploration policy that reaches states a scripted crawler never gets to.",
    approach:
      "A Double Dueling Deep Q-Network. Double Q-learning to stop the overestimation bias that a single network's max operator introduces, and a dueling head to separate state value from action advantage, so the agent can learn that a state is bad without having to evaluate every action in it. Training runs against a mock security environment rather than live devices, which keeps episodes fast and reproducible while the reward shaping is still moving.",
    decisions: [
      {
        title: "Mock environment before real devices",
        body: "Instrumenting real Android targets makes every episode slow and non-deterministic, and a reward function still under design needs thousands of cheap episodes rather than hundreds of expensive ones. Integration with real Android and MobSF data comes after the policy is stable.",
      },
      {
        title: "Tabular Q-learning kept alongside the deep agent",
        body: "The repository keeps a separate Q-Learning implementation next to the DDDQN. A tabular baseline on a reduced state space is the control: if the deep agent cannot beat it, the problem is the reward or the environment, not the network capacity.",
      },
      {
        title: "Agent, environment, and network split into separate modules",
        body: "src/ separates agent.py, environment.py, and network.py so the environment can be swapped from mock to MobSF-backed without touching the learning code.",
      },
    ],
    outcome:
      "In development. The agent trains and evaluates against the mock environment; integration with real Android and MobSF data is the next milestone. No benchmark figures are published yet — when there are, they belong here.",
    repo: "https://github.com/eyuye0319/DDDQN-Android-Security",
  },
  {
    slug: "aegissec-nids",
    title: "AegisSec — AI Network Intrusion Detection",
    role: "Full-stack and ML",
    period: "2026",
    stack: ["FastAPI", "PyTorch", "Scikit-learn", "Scapy", "React 19", "TypeScript"],
    problem:
      "A network intrusion detection system that only classifies traffic still leaves a human to decide what to do about each alert. The goal was a platform that detects, decides, and explains — classification, an automated mitigation action, and a readable account of why.",
    approach:
      "Scapy captures packets and extracts seven features per flow: IP pair, transport ports, protocol headers, frame size, connection frequency, TCP SYN/ACK flags, and payload Shannon entropy. Those feed a supervised layer — Random Forest and a PyTorch DNN trained on NSL-KDD and CICIDS2017 — and a Gymnasium reinforcement learning agent that issues ALLOW, BLOCK, or MONITOR on the live stream. A Gemini-backed layer turns a flagged incident into a forensic explanation and a copyable iptables rule.",
    decisions: [
      {
        title: "Shannon entropy as a feature, not just headers",
        body: "Header fields are trivially spoofable. Payload entropy on a 0–8 scale separates encrypted or packed payloads from plaintext regardless of what the headers claim.",
      },
      {
        title: "Two supervised models rather than one",
        body: "Random Forest gives feature-importance weighting that can be read and argued with; the DNN gives the decision boundary. Both are evaluated with ROC-AUC and confusion matrices, so the cheaper model can be chosen when it is good enough.",
      },
      {
        title: "The LLM explains, it does not decide",
        body: "Gemini runs server-side and only ever produces analysis and suggested firewall rules. The BLOCK decision stays with the RL policy, which is deterministic and auditable. A model that can hallucinate does not get to drop traffic.",
      },
      {
        title: "JWT with role-based access on the dashboard",
        body: "A SOC dashboard that can issue block actions is itself a target. Authentication and RBAC sit in front of every mutating endpoint.",
      },
    ],
    outcome:
      "Deployed, with a live operations dashboard — throughput gauges, malicious-traffic share, attack-vector distribution, and synthetic attack injection for testing the pipeline end to end.",
    repo: "https://github.com/eyuye0319/AI--Security--Netwok--Detection-System",
    live: "https://ai-security-netwok-detection-system.vercel.app",
  },
  {
    slug: "school-management",
    title: "Teklehaymanot School Management System",
    role: "Full-stack",
    period: "2026",
    stack: ["TypeScript", "React", "Recharts", "REST", "JWT"],
    problem:
      "A secondary school in Addis Ababa ran enrolment, attendance, grading, fees, and library lending on separate records. Five groups need the same data at different scopes — administrators, registrars, teachers, students, and parents — and no two of them should see the same view.",
    approach:
      "One data model behind five role-scoped dashboards, over a REST API of roughly a dozen resources: students, teachers, parents, classes, attendance, assignments, grades, finance, library, announcements, and timetables. Recharts renders grade distribution, tuition collection rate, and daily attendance as the administrator's landing view rather than as a report someone has to request.",
    decisions: [
      {
        title: "Role-based access as the primary structure",
        body: "Access scope is not a filter applied to a shared screen — it defines which dashboard renders. A parent sees one linked child's attendance, fees, and performance; a teacher sees a classroom; a registrar sees the school. Building it any other way leaks data by default.",
      },
      {
        title: "Modelled on Ethiopian secondary schooling, not a generic template",
        body: "Grades 9–12, local academic streams, and fees denominated in ETB. A school system that models the wrong grade structure has to be fought at every screen.",
      },
      {
        title: "Documentation shipped inside the app",
        body: "A floating panel carries the user guide, the role permission matrix, and the API reference. Staff learning a new system will not open a separate document, so it sits where the work happens.",
      },
    ],
    outcome:
      "Deployed and covering the five roles across enrolment, attendance, grading, finance, library lending, and announcements.",
    repo: "https://github.com/eyuye0319/Teklehaymanot-School-Mgmt-System",
    live: "https://teklehaymanot-school-mgmt-system.vercel.app",
  },
  {
    slug: "campus-bite",
    title: "Campus Bite",
    role: "Full-stack",
    period: "2026",
    stack: ["PHP", "PostgreSQL", "JavaScript", "CSS"],
    problem:
      "Ordering food on campus meant phoning a restaurant and hoping. Students had no menu, no price list, and no way to know whether an order had been accepted; the restaurants had no queue.",
    approach:
      "A three-tier web application — browser front end, PHP business logic, PostgreSQL persistence — connecting students and staff to partner restaurants. Digital menus with images and prices, a cart, order status tracking, notifications, and an admin panel for the vendors.",
    decisions: [
      {
        title: "Mobile-first, because the whole audience is on a phone",
        body: "Nobody orders lunch from a desktop. The responsive layout was the starting constraint rather than an adaptation.",
      },
      {
        title: "Order status as explicit state, not an assumption",
        body: "The failure mode being replaced was uncertainty. Tracking and notifications exist so the student knows the order was received, without calling to ask.",
      },
    ],
    outcome:
      "Deployed, with ordering, tracking, and a vendor-side admin panel for partner restaurants.",
    repo: "https://github.com/eyuye0319/campus--bite--project",
    live: "https://wubgzercampusbite.netlify.app",
  },
];

export const CONTACT = {
  lead: "Let's build something exceptional",
  body: "Whether you have an upcoming project, a collaborative research inquiry, or just want to connect, feel free to reach out. I am currently open to exciting opportunities in Software Engineering, AI, and Security roles.",
} as const;
