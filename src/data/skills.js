/**
 * Skills Data
 * Add, edit, or remove categories and skill items here.
 * Supported `icon` keys map to Lucide icons in `SkillsGrid.jsx`:
 *   'brain' | 'database' | 'code' | 'barChart' | 'layers' | 'wrench' | 'terminal'
 * `proficiency` is optional (leave blank or use descriptive labels like 'Core', 'Working', 'Foundation').
 */

export const skillCategories = [
  {
    id: 'data-ml',
    index: '01',
    title: 'Data Science & ML',
    icon: 'brain',
    description: 'Exploratory analysis, statistical reasoning, and supervised machine learning.',
    skills: [
      { name: 'Python', icon: 'terminal', proficiency: 'Core' },
      { name: 'NumPy', icon: 'layers', proficiency: 'Core' },
      { name: 'Pandas', icon: 'layers', proficiency: 'Core' },
      { name: 'Matplotlib', icon: 'barChart', proficiency: 'Working' },
      { name: 'Scikit-learn', icon: 'brain', proficiency: 'Working' },
    ],
  },
  {
    id: 'databases-bi',
    index: '02',
    title: 'Databases, BI & Pipelines',
    icon: 'database',
    description: 'Relational database design, querying, spreadsheet analysis, and business reporting.',
    skills: [
      { name: 'MySQL', icon: 'database', proficiency: 'Working' },
      { name: 'PostgreSQL', icon: 'database', proficiency: 'Working' },
      { name: 'Power BI', icon: 'barChart', proficiency: 'Working' },
      { name: 'Excel', icon: 'barChart', proficiency: 'Core' },
      { name: 'ETL Pipelines', icon: 'layers', proficiency: 'Foundation' },
      { name: 'DBMS', icon: 'database', proficiency: 'Foundation' },
    ],
  },
  {
    id: 'web-engineering',
    index: '03',
    title: 'Engineering & Web Stack',
    icon: 'code',
    description: 'Turning models and databases into accessible APIs and web applications.',
    skills: [
      { name: 'JavaScript', icon: 'code', proficiency: 'Working' },
      { name: 'FastAPI', icon: 'terminal', proficiency: 'Working' },
      { name: 'Node.js', icon: 'code', proficiency: 'Working' },
      { name: 'React', icon: 'code', proficiency: 'Working' },
    ],
  },
  {
    id: 'workflow',
    index: '04',
    title: 'Tools & Version Control',
    icon: 'wrench',
    description: 'Collaborative development and structured project tracking.',
    skills: [
      { name: 'Git', icon: 'wrench', proficiency: 'Working' },
      { name: 'GitHub', icon: 'wrench', proficiency: 'Working' },
    ],
  },
];
