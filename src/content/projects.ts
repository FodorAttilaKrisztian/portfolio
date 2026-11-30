
import type { Project } from './types'

/* ===========================================================================
   YOUR PROJECTS
   ---------------------------------------------------------------------------
   The four fields that make a project checkable:
     teamSize + contributions + roleDetail -- your actual share
     metrics with baseline and variation   -- a real result
     limits                                -- what you did not do
     credits                               -- licences of what you reused

   ONE RULE: write `problem` first, without naming a single tool.
   =========================================================================== */

export const projects: Project[] = [
  {
    slug: 'dungeoncrawler',
    title: 'DungeonCrawler – 2D Platform Game',
    tagline:
      'An independently developed 2D platformer featuring combat, exploration, multiple enemy types and persistent player progression.',
    period: '2025',
    context: 'Thesis',
    featured: true,
    stack: [
      'C#',
      'Unity 6',
      'Unity Tilemap',
      'Unity Input System',
      'JSON Serialization',
      'Unity Test Framework',
    ],
    topics: [
      '2D Game Development',
      'Object-Oriented Programming',
      'Game Systems',
      'Persistence',
      'Software Testing',
    ],

    problem:
      'The goal of this project was to develop a complete 2D platform game in which players navigate multiple levels, overcome environmental obstacles and fight different enemies while working towards escaping a dungeon. ' +
      'Beyond implementing the basic gameplay, the project required several interconnected systems to work together, including combat, player progression, checkpoints, persistent game state and user interface components.',

    approach: [
      'Designed and developed the game independently, including its gameplay systems, manually assembled Unity Tilemap levels, environments and user interface.',
      'Implemented player movement mechanics, including running, jumping and double jumping, alongside melee and ranged combat.',
      'Created three enemy variants with different movement and attack behaviours, supported by a damage system involving health, knockback and temporary invincibility.',
      'Developed progression mechanics including collectible power-ups, breakable objects, additional lives and checkpoints.',
      'Implemented a persistent save system using a central data manager and JSON serialization, preserving player statistics, collected items, destroyed objects and level progress.',
      'Built the menus, settings, HUD, pause functionality and victory screen, and tested the implementation through manual playtesting and automated Unity EditMode and PlayMode tests.',
    ],

    result:
      'Completed a playable Windows build featuring a tutorial and two main levels, with implemented combat, enemy behaviours, collectible items, checkpoints and persistent progression. ' +
      'The project also includes a menu and settings system, an in-game HUD, pause functionality and a victory screen. ' +
      'The complete Unity project, a downloadable game archive and the accompanying BSc thesis are available in the public repository.',

    metrics: [],

    teamSize: 'Sole developer, academically supervised',
    contributions: [
      'Conceptualization',
      'Software',
      'Validation',
      'Writing - original draft',
    ],
    roleDetail:
      'I was responsible for the project from initial concept through implementation, testing and documentation. ' +
      'I developed the gameplay systems, designed and assembled the levels, implemented the user interface and persistence mechanisms, and documented the development process in my BSc thesis. ' +
      'The project was completed independently with academic supervision and feedback.',

    limits:
      'The completed version contains a tutorial and two main levels, but does not include a level-selection system or additional stages. ' +
      'As discussed in the thesis, parts of the codebase could benefit from further refactoring: some components have broader responsibilities than ideal, and code duplication remains in certain areas. ' +
      'The project was developed as an individual BSc thesis rather than as a production-ready commercial game. ' +
      'Further development would focus on improving code modularity and maintainability before expanding the gameplay with additional mechanics, enemies and levels.',

    aiUse:
      'ChatGPT was used selectively to support learning unfamiliar Unity concepts, assist with parts of the implementation, and improve the formatting and revision of the thesis. AI-generated suggestions were reviewed and integrated as part of the development and documentation process.',
    
    challenges:
      'One of the more challenging parts of development was implementing reliable player collision detection and platform interaction. ' +
      'During testing, certain platform configurations exposed weaknesses in the initial Raycast-based collision checks, occasionally causing incorrect movement behaviour. ' +
      'I addressed this by increasing the density of the collision checks. ' +
      'Manual playtesting also helped identify gameplay issues that were not immediately apparent during development, leading to additional adjustments to enemy interactions and collision handling.',

    credits:
      'The project uses Unity packages including 2D Animation, 2D Sprite, 2D Tilemap Editor, Input System, Cinemachine and Unity Test Framework. ' +
      'All third-party graphical and audio assets, including sprites, fonts, music and sound effects, were sourced externally. Their original creators and source links are documented in the accompanying BSc thesis. The level layouts and their in-game arrangement were designed and assembled by me.',

    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/FodorAttilaKrisztian/DungeonCrawler',
        kind: 'github',
      },
      {
        label: 'BSc Thesis (PDF)',
        href: 'https://github.com/FodorAttilaKrisztian/DungeonCrawler/blob/main/FodorAttilaKrisztian_L23J3Q_Szakdolgozat.pdf',
        kind: 'paper',
      },
    ],
  },

  {
    slug: 'nutrisense',
    title: 'NutriSense – Uncertainty-Aware Multimodal Dietary Assessment',
    tagline:
      'A collaborative research project exploring how computer vision and additional food information could improve dietary estimation, with an emphasis on uncertainty and real-world usability.',
    period: '2026 (Autumn semester)',
    context: 'Coursework',
    featured: true,
    stack: [],

    researchMethods: [
      'Research Methodology',
      'Computer Vision',
      'Multimodal Machine Learning',
      'Nutrition5k',
      'ResNet-50',
      'Uncertainty Estimation',
      'Conformal Prediction',
    ],

    topics: [
      'Data Science',
      'Computer Vision',
      'Multimodal AI',
      'Regression',
      'Research Design',
      'Uncertainty Quantification',
    ],

    problem:
      'Estimating the nutritional content of a meal from an ordinary photograph is challenging because visual appearance alone does not reliably reveal its ingredients, preparation methods or portion size. ' +
      'These uncertainties can affect calorie and nutrient estimates, particularly when methods are applied to unfamiliar dishes or different culinary contexts. ' +
      'Our work explored how additional information could improve dietary assessment, and how an estimation system could communicate uncertainty rather than presenting every prediction as equally reliable.',

    approach: [
      'Developed an initial mock-up research paper examining five input conditions for calorie estimation: image only, image with ingredient information, image with depth information, image with portion mass, and image with all three additional inputs.',
      'Proposed an experimental methodology using the Nutrition5k dataset and a ResNet-50-based regression model with late fusion. Defined MAE and MAPE as evaluation metrics and structured an error analysis; the numerical results in the mock-up paper are simulated, not results from completed training runs.',
      'Extended the initial research direction into the broader NutriSense proposal, exploring how additional food information could be estimated from everyday smartphone captures.',
      'Proposed a multimodal approach combining food imagery, depth information and portion measurements to estimate ingredients, food volume and mass.',
      'Explored uncertainty-aware predictions, conformal prediction intervals and selective user queries, with the aim of requesting additional information only when it could meaningfully improve an estimate.',
      'Structured a multi-stage research programme covering cross-cuisine generalisation, an annotated multi-cuisine dataset, nutritional estimation beyond calories, a proposed mobile prototype and evaluation studies involving general-population participants and a type 2 diabetes cohort.',
    ],

    result:
      'Produced two connected academic deliverables: a mock-up research paper defining an experimental framework for evaluating multimodal calorie estimation, and the NutriSense proposal extending this work into a broader research programme. ' +
      'The work established a structured methodology for investigating the contribution of additional food information, and developed a research direction incorporating estimated inputs, uncertainty quantification, selective user interaction and cross-cuisine evaluation. ' +
      'Both documents were completed collaboratively as part of the Research Methodology course.',

    roleDetail:
      'We worked as a team of four, with all members contributing equally to both the research paper and the proposal. We jointly developed the research direction, reviewed literature, discussed the methodology and prepared the written deliverables. ' +
      'My contributions included helping identify potentially relevant academic papers, reviewing and selecting sources based on their relevance, and evaluating the methodological choices and claims throughout the work. ' +
      'I also used AI tools selectively to make parts of the literature-gathering and writing process more efficient, improve formatting and double-check claims, completeness and consistency. The final source selection, understanding and evaluation remained our responsibility as authors.',

    metrics: [],

    teamSize: 'Team of 4; equal contribution',

    contributions: [
      'Investigation',
      'Methodology',
      'Writing - original draft',
      'Writing - review & editing',
    ],

    limits:
      'Both deliverables were produced as mock-up research assignments for the Research Methodology course, not as an implemented product or funded research project. ' +
      'The paper does not report completed model training or empirical experiments; its numerical results are simulated and should not be interpreted as measured performance. ' +
      'Similarly, the NutriSense proposal describes a planned research programme. Its dataset size, participant cohorts, performance targets, timeline and proposed consortium are planning elements rather than completed achievements. ' +
      'The proposed system is intended as a dietary assessment prototype, not as a tool for treatment decisions, insulin dosing or other clinical decisions.',

    aiUse:
      'AI tools were used selectively to support literature discovery, improve text formatting and help check claims, completeness and consistency during the research and writing process. I reviewed and selected the relevant papers myself, and evaluated the suggestions rather than relying on AI-generated content as a substitute for understanding or assessing the sources.',

    credits:
      'The work draws on previously published academic literature and the Nutrition5k dataset, with sources credited in the research paper and proposal. The project does not claim ownership of the underlying dataset or cited research.',

    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/FodorAttilaKrisztian/NutriSense',
        kind: 'github',
      },
      {
        label: 'Mock Research Paper (PDF)',
        href: 'https://github.com/FodorAttilaKrisztian/NutriSense/blob/main/docs/Evaluating%20Computer%20Vision%20Approaches%20for%20Calorie%20Tracking.pdf',
        kind: 'paper',
      },
      {
        label: 'Research Proposal (PDF)',
        href: 'https://github.com/FodorAttilaKrisztian/NutriSense/blob/main/docs/NutriSense%20Proposal.pdf',
        kind: 'paper',
      },
    ],

  },

  {
    slug: 'fitness-nlp',
    title: 'What Makes a Fitness Post Score Higher? – Exploratory NLP Analysis',
    tagline:
      'An exploratory data-science project investigating whether the text and length of fitness-related Reddit submissions are associated with above-median community scores.',

    period: '2026 (Autumn semester)',
    context: 'Coursework',
    featured: true,

    stack: [
      'Python',
      'pandas',
      'NumPy',
      'scikit-learn',
      'TF-IDF',
      'Logistic Regression',
      'Matplotlib',
    ],

    topics: [
      'Natural Language Processing',
      'Data Science',
      'Exploratory Data Analysis',
      'Text Classification',
      'Feature Engineering',
      'Model Evaluation',
      'Data Quality',
    ],

    problem:
      'Online fitness communities contain large amounts of user-generated text alongside engagement information. It is interesting to investigate whether the way people write about fitness-related topics is associated with how their submissions are received by the community. ' +
      'This project examines whether textual information can distinguish higher-scoring submissions from lower-scoring ones, and whether text provides useful information beyond simpler characteristics such as post length.',

    approach: [
      'Explored the Reddit r/Fitness dataset, inspecting its structure, missing values, score distribution and time coverage. Separated submissions from comments using the export structure and checked title and URL indicators before removing comment records.',
      'Identified recurring discussion-thread templates using repeated normalised titles and exact body text. Compared multiple repetition thresholds to understand how the filtering heuristic affected the retained sample.',
      'Investigated the unusual concentration of zero-score submissions in April 2022. Retained April in the primary analysis because the cause was unknown, then evaluated a second sample excluding that month as a sensitivity check.',
      'Defined the target as whether a submission scored strictly above the analysed sample median. Compared a majority-class baseline, length-only logistic regression, TF-IDF text classification and a combined text-and-length model.',
      'Used scikit-learn pipelines to keep feature extraction and scaling within the cross-validation process, reducing information leakage. Evaluated models using repeated stratified five-fold cross-validation, reporting accuracy, balanced accuracy and F1-score.',
      'Compared title-only and body-only text models, performed sensitivity analysis excluding April 2022, and inspected a cross-validated confusion matrix to better understand model errors.',
    ],

    result:
      'The primary analysis retained 193 submissions after separating comments and filtering recurring discussion-thread templates. The target classes contained 97 at-or-below-median submissions and 96 above-median submissions. ' +
      'The length-only model achieved 68.0% mean accuracy, compared with 66.2% for TF-IDF text alone, 67.6% for the combined model and 50.3% for the majority-class baseline. ' +
      'Body-only text performed better than title-only text (65.8% versus 52.7%), although combining text and length did not improve on the length-only baseline in the primary sample. ' +
      'The results suggest that simple post characteristics can be competitive with text-based features in a small, filtered dataset, and highlight the importance of comparing NLP models against meaningful baselines.',

    metrics: [
      {
        label: 'Length-only accuracy',
        value: '68.0%',
        baseline: '50.3% majority-class baseline',
        variation: '±5.7 percentage points across folds',
        runs: '5-fold stratified cross-validation, repeated 5 times',
        note: 'Primary sample; 193 submissions. The standard deviation describes variation across overlapping folds, not a confidence interval.',
      },
      {
        label: 'TF-IDF text accuracy',
        value: '66.2%',
        baseline: '50.3% majority-class baseline',
        variation: '±7.4 percentage points across folds',
        runs: '5-fold stratified cross-validation, repeated 5 times',
        note: 'Text-only logistic regression using title and body text.',
      },
      {
        label: 'Combined text and length accuracy',
        value: '67.6%',
        baseline: '50.3% majority-class baseline',
        variation: '±6.8 percentage points across folds',
        runs: '5-fold stratified cross-validation, repeated 5 times',
        note: 'The combined model did not outperform the length-only model in the primary sample.',
      },
    ],

    teamSize: 'Individual coursework project; AI-assisted development',

    contributions: [
      'Investigation',
      'Data curation',
      'Formal analysis',
      'Methodology',
      'Validation',
      'Visualization',
      'Writing - original draft',
      'Writing - review & editing',
    ],

    roleDetail:
      'I selected the topic and dataset, explored the data and developed the analytical direction of the project. I worked through the preprocessing decisions, examined the data-quality issues, defined the classification target and compared alternative feature sets and baseline models. ' +
      'I used AI tools to support iterative development, code review, notebook organisation and documentation. I reviewed and ran the resulting analysis, and the project is structured so that I can explain and defend the preprocessing, modelling and evaluation decisions.',

    limits:
      'The analysed sample is small and highly filtered: the original export contains 1,874 mixed records, while the primary modelling sample contains 193 submissions after removing comments and recurring discussion-thread templates. The filtering rules are heuristic and may remove legitimate posts or retain some recurring templates. ' +
      'The April 2022 data contains an unusual concentration of zero-score submissions, but the available information does not establish its cause. Excluding April changes the model results, demonstrating that the findings are sensitive to sample composition. ' +
      'The target is a relative above-median score label rather than a universal definition of popularity. Scores may also have been observed at different times after publication. ' +
      'The dataset covers only one subreddit and a limited time period, and no independent hold-out test set was used. Repeated cross-validation provides an internal performance estimate, not evidence of generalisation to other communities or future Reddit submissions. The results should therefore be interpreted as exploratory associations rather than reliable predictions of post performance.',

    challenges:
      'A major challenge was distinguishing individual user submissions from recurring community discussion threads and comment records. These records could otherwise dominate the text features without representing the kind of content the project intended to study. ' +
      'Another challenge was interpreting the unusual concentration of zero scores in April 2022. Rather than assuming an unverified explanation and removing the month from the main analysis, I retained it and treated exclusion as a separate sensitivity analysis. ' +
      'Finally, comparing the TF-IDF models against a simple post-length baseline revealed that the more complex text-based approach did not automatically produce better results. This made baseline selection and careful interpretation an important part of the project.',

    aiUse:
      'AI tools were used during the iterative development and review of the notebook, including support with code organisation, debugging, methodological discussion and documentation. I reviewed and executed the analysis and am responsible for understanding the dataset, preprocessing decisions, modelling approach and interpretation of the results.',

    credits:
      'The dataset was obtained from a Kaggle dataset titled "Reddit: /r/Fitness (Submissions & Comments)" by thedevastator. Its Kaggle listing identifies it as CC0 1.0 Universal (Public Domain Dedication), although this does not independently verify the copyright or other rights status of the underlying Reddit content. The original dataset is not included in the repository. The analysis uses pandas, NumPy, Matplotlib and scikit-learn.',

    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/FodorAttilaKrisztian/fitness-post-score-analysis',
        kind: 'github',
      },
      {
        label: 'Jupyter Notebook',
        href: 'https://github.com/FodorAttilaKrisztian/fitness-post-score-analysis/blob/main/fitness_nlp_portfolio.ipynb',
        kind: 'notebook',
      },
    ],
  },
]