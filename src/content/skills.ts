
import type { SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  {
    label: 'Programming languages',
    skills: [
      { name: 'Python', level: 5, evidence: 'fitness-nlp' },
      { name: 'C#', level: 4, evidence: 'dungeoncrawler' },
    ],
  },
  {
    label: 'Data science and data analysis',
    skills: [
      { name: 'NumPy', level: 4, evidence: 'fitness-nlp' },
      { name: 'pandas', level: 4, evidence: 'fitness-nlp' },
      { name: 'Exploratory data analysis', level: 4, evidence: 'fitness-nlp' },
      { name: 'Data preprocessing', level: 4, evidence: 'fitness-nlp' },
      { name: 'Feature engineering', level: 4, evidence: 'fitness-nlp' },
      { name: 'Data visualisation', level: 5, evidence: 'fitness-nlp' },
      { name: 'Matplotlib', level: 4, evidence: 'fitness-nlp' },
      { name: 'Data quality assessment', level: 4, evidence: 'fitness-nlp' },
    ],
  },
  {
    label: 'Machine learning and NLP',
    skills: [
      { name: 'scikit-learn', level: 4, evidence: 'fitness-nlp' },
      { name: 'Natural language processing', level: 4, evidence: 'fitness-nlp' },
      { name: 'TF-IDF', level: 3, evidence: 'fitness-nlp' },
      { name: 'Logistic regression', level: 5, evidence: 'fitness-nlp' },
      { name: 'Text classification', level: 4, evidence: 'fitness-nlp' },
      { name: 'Baseline modelling', level: 4, evidence: 'fitness-nlp' },
      { name: 'Cross-validation', level: 4, evidence: 'fitness-nlp' },
      { name: 'Model evaluation', level: 4, evidence: 'fitness-nlp' },
    ],
  },
  {
    label: 'Software development and testing',
    skills: [
      { name: 'Unity', level: 4, evidence: 'dungeoncrawler' },
      { name: 'Object-oriented programming', level: 5, evidence: 'dungeoncrawler' },
      { name: 'JSON serialization', level: 4, evidence: 'dungeoncrawler' },
      { name: 'Software testing', level: 4, evidence: 'dungeoncrawler' },
      { name: 'Unity Test Framework', level: 5, evidence: 'dungeoncrawler' },
      { name: 'Git and GitHub', level: 5, evidence: 'dungeoncrawler' },
    ],
  },
  {
    label: 'Research and analytical methods',
    skills: [
      { name: 'Research methodology', level: 4, evidence: 'nutrisense' },
      { name: 'Research design', level: 4, evidence: 'nutrisense' },
      { name: 'Literature review', level: 4, evidence: 'nutrisense' },
      { name: 'Technical writing', level: 3, evidence: 'nutrisense' },
      { name: 'Experimental design', level: 2, evidence: 'nutrisense' },
    ],
  },
]

export const languages: { name: string; level: string }[] = [
  { name: 'Hungarian', level: 'Native' },
  { name: 'English', level: 'C1 - full professional' },
]