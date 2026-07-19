export const profile = {
  name: 'Rounak Saha',
  role: 'Data Engineer',
  stackLine: 'Azure · Databricks · PySpark · SQL · Snowflake · Microsoft Fabric',
  intro:
    'Building scalable cloud data platforms and high-performance ETL pipelines for enterprise analytics.',
  about:
    'I am a Data Engineer with 3+ years of experience designing scalable ETL pipelines and cloud data platforms using Azure Databricks, PySpark, Azure Data Factory, SQL, Snowflake, and Microsoft Fabric. Most of that work has been inside the insurance domain, where correctness and auditability matter as much as throughput.',
  specialties: [
    'Data Engineering',
    'Cloud Migration',
    'Big Data Processing',
    'Data Warehousing',
    'Performance Optimization',
    'ETL Development',
  ],
  email: 'hello@rounaksaha.dev',
  linkedin: 'https://linkedin.com/in/rounak-saha',
  github: 'https://github.com/rounaksaha',
};

export const stats = [
  { label: 'Years Experience', value: 3, suffix: '+' },
  { label: 'Data Migrated', value: 600, suffix: ' TB+' },
  { label: 'Tables Migrated', value: 6400, suffix: '+' },
  { label: 'Jobs Migrated', value: 1000, suffix: '+' },
  { label: 'Pipeline Reliability', value: 99.9, suffix: '%' },
];

export type SkillCategory = {
  category: string;
  skills: { name: string; level: number }[];
};

export const skillGroups: SkillCategory[] = [
  {
    category: 'Languages',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'SQL', level: 92 },
      { name: 'PySpark', level: 88 },
    ],
  },
  {
    category: 'Big Data',
    skills: [
      { name: 'Apache Spark', level: 85 },
      { name: 'Databricks', level: 90 },
      { name: 'Delta Lake', level: 87 },
    ],
  },
  {
    category: 'Cloud',
    skills: [
      { name: 'Azure', level: 90 },
      { name: 'Azure Data Factory', level: 88 },
      { name: 'ADLS Gen2', level: 85 },
      { name: 'Microsoft Fabric', level: 80 },
      { name: 'Snowflake', level: 75 },
    ],
  },
  {
    category: 'Databases',
    skills: [
      { name: 'SQL Server', level: 85 },
      { name: 'Oracle', level: 75 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'Power BI', level: 80 },
      { name: 'Tableau', level: 65 },
      { name: 'Azure DevOps', level: 75 },
    ],
  },
];

export type ExperienceItem = {
  company: string;
  role: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  achievement: string;
};

export const experience: ExperienceItem[] = [
  {
    company: 'Tata Consultancy Services',
    role: 'Data Engineer',
    duration: 'Insurance domain · Current',
    responsibilities: [
      'Design and own metadata-driven ETL pipelines across Bronze, Silver, and Gold layers for enterprise insurance data',
      'Built the Audit Balance Control (ABC) framework: automated row-count reconciliation, schema drift checks, and audit controls across pipelines',
      'Migrated legacy data estates into Unity Catalog with zero-downtime cutover strategies',
      'Partner with analytics and BI teams to expose governed, reconciled datasets for downstream reporting',
    ],
    technologies: ['Azure Databricks', 'PySpark', 'ADF', 'ADLS', 'Delta Lake', 'SQL'],
    achievement:
      'The ABC framework cut manual validation effort by roughly 50% and became the reference pattern for audit controls across the account.',
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  features: string[];
  stats?: { label: string; value: string }[];
  architecture: string[];
  github?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    slug: 'enterprise-data-migration',
    title: 'Enterprise Data Migration',
    description:
      'A metadata-driven migration framework moving legacy on-prem warehouses into Azure, with incremental loads and built-in validation at every hop.',
    stack: ['Azure', 'ADF', 'Databricks', 'PySpark', 'SQL'],
    features: [
      'Incremental Load',
      'Metadata Driven Pipeline',
      'Logging',
      'Monitoring',
      'Validation',
    ],
    architecture: ['Source Systems', 'Azure Data Factory', 'ADLS Raw', 'Databricks', 'Delta Lake', 'Serving Layer'],
  },
  {
    slug: 'audit-balance-control',
    title: 'Audit Balance Control (ABC) Framework',
    description:
      'A metadata-driven reconciliation framework built for an insurance client: automated row-count checks, schema validation, and audit trails across every pipeline run, without hand-written checks per table.',
    stack: ['Databricks', 'PySpark', 'Delta Lake', 'SQL'],
    features: [
      'Automated Row-Count Reconciliation',
      'Schema Drift Detection',
      'Audit Trail Logging',
      'Config-Driven, Zero Hardcoding',
    ],
    stats: [
      { label: 'Manual Effort Reduced', value: '~50%' },
      { label: 'Domain', value: 'Insurance' },
    ],
    architecture: ['Pipeline Run', 'Metadata Config', 'ABC Engine', 'Reconciliation Report', 'Audit Log'],
  },
  {
    slug: 'unity-catalog-migration',
    title: 'Unity Catalog Migration',
    description:
      'Migrated an enterprise data estate into Unity Catalog for unified governance, lineage, and access control across workspaces.',
    stack: ['Databricks', 'Unity Catalog', 'ADLS', 'PySpark'],
    features: ['Centralized Governance', 'Lineage Tracking', 'Fine-Grained Access Control'],
    stats: [
      { label: 'Data Migrated', value: '600 TB' },
      { label: 'Tables', value: '6,400' },
      { label: 'Containers', value: '50' },
      { label: 'Jobs', value: '1,000' },
    ],
    architecture: ['Legacy Metastore', 'Mapping & Validation', 'Unity Catalog', 'Workspace Access Grants'],
  },
  {
    slug: 'healthcare-data-platform',
    title: 'Healthcare Data Platform',
    description:
      'A Medallion Architecture platform turning raw healthcare source data into governed, reportable datasets for Power BI dashboards.',
    stack: ['ADF', 'ADLS', 'Databricks', 'Delta Lake', 'Power BI'],
    features: ['Bronze/Silver/Gold Layers', 'Slowly Changing Dimensions', 'Row-Level Security', 'Scheduled Refresh'],
    architecture: ['Source', 'ADF', 'ADLS', 'Bronze', 'Silver', 'Gold', 'Power BI'],
  },
];

export type CaseStudy = {
  problem: string;
  solution: string[];
  result: string;
};

export const caseStudies: CaseStudy[] = [
  {
    problem: 'Slow ETL Pipeline',
    solution: ['Broadcast Join', 'Partition Optimization', 'Caching', 'Delta OPTIMIZE'],
    result: 'Runtime reduced by 75%',
  },
  {
    problem: 'Untracked Data Quality Drift Across Pipelines',
    solution: ['Metadata-Driven Reconciliation', 'Automated Schema Checks', 'Centralized Audit Logging'],
    result: 'Manual validation effort cut by ~50%',
  },
  {
    problem: 'Fragmented Governance Across Workspaces',
    solution: ['Unity Catalog Migration', 'Standardized Access Grants', 'Lineage Documentation'],
    result: '6,400+ tables unified under one governance model',
  },
];

export const certifications = [
  {
    name: 'Microsoft Certified: Fabric Data Engineer Associate (DP-700)',
    issuer: 'Microsoft',
    year: '2025',
  },
  {
    name: 'Microsoft Certified: Azure Data Fundamentals (DP-900)',
    issuer: 'Microsoft',
    year: '2024',
  },
  {
    name: 'Databricks Certified Data Engineer',
    issuer: 'Databricks',
    year: 'Planned',
    upcoming: true,
  },
];

export const blogs = [
  {
    title: 'Understanding Delta Lake',
    excerpt:
      'ACID transactions, time travel, and why Delta Lake changed how I think about the lakehouse.',
    tag: 'Lakehouse',
    readTime: '6 min',
  },
  {
    title: 'Medallion Architecture, Explained',
    excerpt:
      'How Bronze, Silver, and Gold layers earn their keep in a real enterprise pipeline.',
    tag: 'Architecture',
    readTime: '8 min',
  },
  {
    title: 'Spark Performance Optimization',
    excerpt:
      'Broadcast joins, partitioning, and caching strategies that actually move the needle.',
    tag: 'Spark',
    readTime: '10 min',
  },
  {
    title: 'PySpark Interview Guide',
    excerpt:
      'The questions I actually got asked, and how I think through them now.',
    tag: 'Career',
    readTime: '12 min',
  },
  {
    title: 'ADF Best Practices',
    excerpt:
      'Patterns for metadata-driven pipelines that scale past the first ten tables.',
    tag: 'ADF',
    readTime: '7 min',
  },
];

export const techExplorer = [
  {
    tech: 'Azure',
    color: '#3B82F6',
    projects: ['enterprise-data-migration', 'healthcare-data-platform'],
  },
  {
    tech: 'Databricks',
    color: '#06B6D4',
    projects: ['audit-balance-control', 'unity-catalog-migration', 'healthcare-data-platform'],
  },
  {
    tech: 'Snowflake',
    color: '#38BDF8',
    projects: [],
  },
];

export const sqlSnippets = [
  {
    title: 'Naive full-table scan join',
    bad: true,
    code: `SELECT o.order_id, c.customer_name
FROM orders o
JOIN customers c
  ON o.customer_id = c.customer_id;`,
    note: 'Shuffles both large tables across the cluster for every run.',
  },
  {
    title: 'Broadcast join on small dimension',
    bad: false,
    code: `SELECT /*+ BROADCAST(c) */ o.order_id, c.customer_name
FROM orders o
JOIN customers c
  ON o.customer_id = c.customer_id;`,
    note: 'Broadcasts the small customers table, avoiding a full shuffle.',
  },
  {
    title: 'Unoptimized aggregation',
    bad: true,
    code: `SELECT customer_id, COUNT(*) 
FROM orders
GROUP BY customer_id;`,
    note: 'Fine at small scale, expensive once partitions are skewed.',
  },
  {
    title: 'Partition-aware aggregation',
    bad: false,
    code: `SELECT customer_id, COUNT(*) 
FROM orders
WHERE order_date >= current_date() - INTERVAL 90 DAYS
GROUP BY customer_id;`,
    note: 'Partition pruning on order_date keeps the scan narrow.',
  },
];

export const timeline = [
  { year: '2023', label: 'Joined TCS as Data Engineer', detail: 'Onboarded onto insurance-domain ETL pipelines' },
  { year: '2024', label: 'Earned DP-900', detail: 'Azure Data Fundamentals' },
  { year: '2024', label: 'Built the ABC Framework', detail: 'Metadata-driven audit and reconciliation engine' },
  { year: '2025', label: 'Earned DP-700', detail: 'Microsoft Fabric Data Engineer Associate' },
  { year: '2025', label: 'Unity Catalog Migration', detail: '600 TB, 6,400+ tables migrated' },
];

export const testimonials = [
  {
    quote:
      'Placeholder testimonial — swap in a real quote from a manager or teammate once you have one.',
    name: 'Name Surname',
    role: 'Engineering Manager',
  },
  {
    quote:
      'Placeholder testimonial — swap in a real quote from a manager or teammate once you have one.',
    name: 'Name Surname',
    role: 'Senior Data Engineer',
  },
];

export const githubStats = {
  username: 'your-github-username',
  totalRepos: 24,
  totalStars: 58,
  followers: 42,
  pinned: [
    { name: 'metadata-etl-framework', desc: 'Metadata-driven ETL scaffolding for ADF + Databricks', stars: 21, lang: 'Python' },
    { name: 'delta-lake-playbook', desc: 'Reusable Delta Lake patterns and optimization recipes', stars: 17, lang: 'Python' },
    { name: 'pyspark-interview-prep', desc: 'Worked PySpark interview problems with explanations', stars: 12, lang: 'Jupyter Notebook' },
    { name: 'adf-pipeline-templates', desc: 'ARM/JSON templates for common ADF pipeline patterns', stars: 8, lang: 'JSON' },
  ],
};
