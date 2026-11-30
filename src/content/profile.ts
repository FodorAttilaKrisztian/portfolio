import type { Profile } from './types'

/* ===========================================================================
   YOUR PROFILE
   ---------------------------------------------------------------------------
   This file contains the personal and professional information displayed
   throughout the portfolio. Keep all information accurate and up to date.

   Work top to bottom. `summary` is the graded part, so give it the most time.
   =========================================================================== */

export const profile: Profile = {
  name: 'Attila Krisztián Fodor',

  // Under ~70 characters. A position, not an aspiration.
  // "MSc Data Science student - time series and forecasting" beats
  // "aspiring data wizard", because the first one tells a reader what you do.
  headline: 'AI MSc Student | Data Science & Machine Learning',

  location: 'Kartal, Hungary',

  // Delete if untrue. A stale availability line costs you credibility.
  availability: 'Open to winter 2026/27 internships in Data Science and Applied ML',

  // Square, 400px+, face filling the frame. Delete to hide.
  avatar: '/images/prof_pic.jpg',

  // 2-3 sentences for the home page. The full summary lives on About.
  // This is the "readable in seconds" slot: say what you do, and what the
  // reader will find if they keep going.
  pitch:
    'I am an Artificial Intelligence MSc student at Eötvös Loránd University, particularly interested in data science, data analysis, visualisation and machine learning. ' +
    'My background combines independent software development, practical web development, game development and academic projects exploring how data-driven methods can solve real-world problems.',
  /* -------------------------------------------------------------------------
     THE 10-15 SENTENCE SUMMARY  (the assessed part)

     The guideline is candid that it found NO source for a 10-15 sentence
     summary: career centres advise 2-5 sentences for a CV. The length comes
     from your course requirement, so the 12-slot scaffold below is a structure
     to fill, not a text to copy.

       1  Who I am          programme, university, one-phrase focus
       2  Background        first degree and what it gave you
       3  Technical strengths  2-3 skills provable by a project on this site
       4  Best project      what you built and the result, with the metric
       5  Second project    or thesis, with your role
       6  Working style     how you work in a team, with a concrete example
       7  What I do now     current courses, thesis, internship, research group
       8  What I am learning  one thing, and why
       9  Tools             only tools used in the projects shown
      10  What I look for   role type and kind of problem
      11  Future plan       where you want to be in 2-3 years
      12  Contact           how to reach you, and about what
      13-15 Optional        languages, a talk or paper, why this field

     Rules that separate this from filler:
       - First person, and one tense throughout.
       - At least one real number.
       - Name real tools, not "modern technologies".
       - Every claim must be backed by something on this site. That is the
         question to take to your mentor teacher.
       - Read it aloud. If you would not say a sentence in an interview, cut it.
       - Cut: passionate, enthusiastic, cutting-edge, leverage, seamlessly,
         journey, ever-evolving, team player, hardworking, detail-oriented.

     Below is 15 sentences in three paragraphs. The site counts them for you.
     ------------------------------------------------------------------------- */
  summary: [
    // slots 1-3: education and professional background
    'I completed a BSc in Computer Science at Eötvös Loránd University (ELTE), where I developed a foundation in programming, software engineering and computer science. ' +
    'During my studies, I gained practical experience through an internship involving frontend development, as well as independent software development through my BSc thesis. ' +
    'Together, these experiences allowed me to work on both an existing web application and a software project developed independently from the ground up.',

    // slots 4-7: best project and professional experience
    'My BSc thesis project was DungeonCrawler, a 2D platform game developed independently using C# and Unity. ' +
    'I implemented its core gameplay systems, including player movement, combat, three enemy variants, collectible power-ups, level progression and a persistent save system. ' +
    'The project also involved designing the user interface, managing game state through JSON serialization, and testing the implemented functionality. ' +
    'During my internship, I worked primarily on frontend development using React for a web shop offering subscription-based company hosting services. ' +
    'My responsibilities included modifying and redesigning pages, as well as inspecting page behaviour and network requests using browser developer tools.',

    // slots 8-12: current studies, interests and future plans
    'I am currently developing my knowledge of data science, machine learning and deep learning through the Artificial Intelligence MSc programme, including practical coursework involving Python and PyTorch. ' +
    'I have particularly enjoyed Introduction to Data Science, where I have become more interested in exploring datasets, analysing patterns and communicating findings through data visualisation, using tools such as NumPy and pandas. ' +
    'I also enjoy the more model-focused side of the field, which I have explored through Deep Network Development and practical work with neural networks. ' +
    'My current academic work has also introduced me to computer vision and multimodal AI through a research proposal and a mock-up research paper exploring nutritional estimation from food images. ' +
    'I am interested in opportunities where I can combine data analysis, visualisation and machine learning to investigate problems and develop useful, data-driven solutions. ' +
    'In the coming years, I aim to build a career in data science or a related machine learning field, continuing to develop both my analytical and technical skills. ' +
    'This portfolio presents selected examples of my work, the technical approaches I used and the skills I am continuing to develop.',
  ],

  // First two become buttons. Drop any you do not have rather than linking an
  // empty profile.
  links: [
    { label: 'GitHub', href: 'https://github.com/FodorAttilaKrisztian', kind: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/attila-fodor-606b141a6/', kind: 'linkedin' },
    { label: 'CV (PDF)', href: '/cv.pdf', kind: 'cv' },
  ],

  // Use an address you will still read in two years. A university address that
  // expires at graduation is a common and expensive mistake.
  email: 'atti.fodor55@gmail.com',

  /* GUIDELINE CK-40. One honest line, shown on the Contact page. The evidence
     for disclosing is strong in publishing (ICMJE) and the guideline is open
     that applying it to portfolios is a recommendation rather than a rule.
     Developers themselves report low trust in AI output, so showing your
     verification is what makes the disclosure worth anything. */
  aiNote:
    'I used AI assistance to help refine parts of the portfolio text. ' +
    'The descriptions are based on my own academic and professional work, and I am responsible for checking their accuracy.',

  /* GUIDELINE CK-36: visible TASL attribution (title, author, source, licence)
     for everything third-party. Keep this accurate -- it is the cheapest
     possible way to show you understand licensing. */
  attributions: [
    {
      what: 'GitHub and LinkedIn icon paths',
      author: 'Simple Icons contributors',
      source: 'https://simpleicons.org',
      licence: 'CC0 1.0',
    },
    {
      what: 'Interface icons',
      author: 'Lucide contributors',
      source: 'https://lucide.dev',
      licence: 'ISC',
    },
    {
      what: 'Space Grotesk typeface',
      author: 'Florian Karsten',
      source: 'https://fonts.google.com/specimen/Space+Grotesk',
      licence: 'SIL Open Font License 1.1',
    },
    {
      what: 'IBM Plex Sans and IBM Plex Mono typefaces',
      author: 'IBM',
      source: 'https://github.com/IBM/plex',
      licence: 'SIL Open Font License 1.1',
    },
  ],
}

/* ===========================================================================
   SITE SETTINGS
   =========================================================================== */
export const site = {
  /** Browser tab and search result title. */
  title: 'Attila Krisztián Fodor - Artificial Intelligence MSc',
  /** Search and link-preview description, around 150 characters. */
  description:
    'Portfolio of Attila Krisztián Fodor, Artificial Intelligence MSc student at Eötvös Loránd University. Showcasing software development, data science and machine learning projects.',
  /** Your deployed URL, no trailing slash. Fill in after the first deploy. */
  url: 'https://attila-fodor-portfolio.netlify.app',
  /** Which pages exist. The guideline's page anatomy is Home, About, Projects,
   *  Evidence, Contact. Turn one off and it leaves the navigation too. An empty
   *  page looks worse than a missing one. */
  pages: {
    about: true,
    projects: true,
    evidence: true,
    contact: true,
  },
}
