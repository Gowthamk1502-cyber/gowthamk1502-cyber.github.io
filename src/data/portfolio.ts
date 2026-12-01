/**
 * Central portfolio data — curated from Gowtham K's resume (Gowtham_K_Resume.pdf).
 * Keeps only portfolio-suitable highlights: profile, curated ML domains, products, stack, and journey.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Gowtham K',
  displayName: 'Gowtham K',
  firstName: 'GOWTHAM',
  seriesTag: 'THE SERIES',
  originalLabel: 'A GOWTHAM K ORIGINAL',
  role: 'Machine Learning Engineer',
  tagline: ['ML Engineer', 'Computer Vision & Transformers', 'Deep RL & Graph AI'],
  intro:
    'Machine Learning Engineer with 2 years of hands-on experience designing, training, and evaluating end-to-end models across Computer Vision, Healthcare AI, Cybersecurity, and Reinforcement Learning using Python, PyTorch, and TensorFlow.',
  location: 'Nagercoil, Tamil Nadu',
  email: 'kgowtham1502@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/gowtham-k-49517839a',
    github: 'https://github.com/Gowthamk1502-cyber',
  },
  resumePdf: '/assets/Gowtham_K_Resume.pdf',
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Gowtham K',
  },
  interests: ['Vision Transformers (Swin, CSWin, PVT)', 'Reinforcement Learning (PPO, DDQN)', 'Spatio-Temporal Graph Attention (STGAT)'],
};

export const education = [
  {
    school: 'Amrita College of Engineering and Technology',
    place: 'Nagercoil, Tamil Nadu',
    degree: 'Bachelor of Engineering in Computer Science',
    period: '2019 – 2023',
    score: 'B.E. Computer Science',
  },
];

export const experience = [
  {
    company: 'Researcher Lyceum',
    role: 'Machine Learning Engineer',
    place: 'India',
    period: 'Apr 2024 – Apr 2026',
    points: [
      'Built pixel-level skin cancer segmentation (U-Net + Swin Transformer), underwater detection (YOLO + CSWin), blind image restoration (PVT), and facial micro-expression detection (LS-ViT).',
      'Designed a neonatal seizure detection system using a CNN-RNN hybrid architecture over multi-channel EEG signals.',
      'Engineered smart grid attack detection with STGAT and Android malware detection with CNN on system call sequences.',
      'Implemented DDQN and PPO reinforcement learning agents for smart grid load/islanding control and smart city traffic signal timing.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'vision-transformers-suite',
    title: 'Medical & Restoration Vision',
    year: '2025',
    genre: 'Computer Vision • Transformers',
    logline: 'Vision Transformer pipelines for skin cancer segmentation, underwater detection, blind restoration, and micro-expressions.',
    stack: ['PyTorch', 'U-Net', 'Swin', 'CSWin', 'PVT', 'YOLO', 'MATLAB'],
    build: [
      'Developed pixel-level dermoscopic skin cancer segmentation combining U-Net spatial skip-connections with a Swin Transformer backbone.',
      'Built real-time underwater object detection (YOLO + CSWin), blind image restoration (PVT), and LS-ViT facial expression recognition.',
    ],
    features: [
      'Skin cancer lesion segmentation (U-Net + Swin Transformer)',
      'Underwater object detection (YOLO + CSWin Transformer)',
      'Blind image restoration (Pyramid Vision Transformer)',
      'Micro & macro facial expression detection (LS-ViT)',
    ],
    metrics: [
      { value: '4', label: 'vision architectures' },
      { value: 'Swin/PVT', label: 'transformer backbones' },
      { value: 'Pixel', label: 'lesion segmentation' },
    ],
    github: 'https://github.com/Gowthamk1502-cyber',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'smart-systems-rl',
    title: 'Smart Grid & Traffic Deep RL',
    year: '2026',
    genre: 'Reinforcement Learning • Control',
    logline: 'Adaptive real-time control for smart grid load management, islanding detection, and smart city traffic optimization.',
    stack: ['PyTorch', 'PPO', 'DDQN', 'Deep Q-Learning', 'RNN'],
    build: [
      'Developed smart grid load management and islanding detection policies using Double DQN (DDQN) and Proximal Policy Optimization (PPO).',
      'Implemented PPO-based smart city traffic signal timing and RNN IoT agricultural yield forecasting.',
    ],
    features: [
      'Smart grid load management & islanding detection (DDQN & PPO)',
      'Dynamic smart city traffic signal optimization (PPO)',
      'Smart agriculture crop yield prediction (RNN + IoT sensors)',
    ],
    metrics: [
      { value: 'PPO / DDQN', label: 'RL policy optimization' },
      { value: 'Real-Time', label: 'adaptive control' },
      { value: 'IoT', label: 'sensor & grid telemetry' },
    ],
    github: 'https://github.com/Gowthamk1502-cyber',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'graph-healthcare-ai',
    title: 'EEG Seizure & Grid STGAT AI',
    year: '2026',
    genre: 'Healthcare AI • Cybersecurity • Graph AI',
    logline: 'Multi-channel EEG seizure detection, STGAT smart grid attack defense, and CNN Android malware classification.',
    stack: ['STGAT', 'CNN-RNN', 'TensorFlow', 'Keras', 'PyTorch'],
    build: [
      'Designed a neonatal seizure detection model using a CNN-RNN hybrid over multi-channel EEG signal data.',
      'Built STGAT anomaly detection for smart grid sensor graphs and a CNN classifier over Android system call sequences.',
    ],
    features: [
      'Neonatal seizure detection from multi-channel EEG (CNN-RNN)',
      'Smart grid cyber-attack detection (STGAT)',
      'Android malware detection from system call sequences (CNN)',
    ],
    metrics: [
      { value: 'STGAT', label: 'graph attention network' },
      { value: 'CNN-RNN', label: 'EEG hybrid architecture' },
      { value: 'Multi-Ch', label: 'clinical & cyber streams' },
    ],
    github: 'https://github.com/Gowthamk1502-cyber',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'vision-transformers',
    title: 'Computer Vision & ViTs',
    org: 'Researcher Lyceum',
    detail: 'Delivered U-Net + Swin segmentation, YOLO + CSWin underwater detection, PVT blind restoration, and LS-ViT micro-expression recognition.',
    laurel: 'Vision Domain',
  },
  {
    id: 'deep-rl-systems',
    title: 'Reinforcement Learning',
    org: 'Smart Grid & Traffic',
    detail: 'Engineered adaptive real-time control systems with PPO, DDQN, and Deep Q-Learning across energy grids and urban intersections.',
    laurel: 'RL Control',
  },
  {
    id: 'healthcare-ai',
    title: 'Healthcare & Signal AI',
    org: 'Clinical EEG & Dermoscopy',
    detail: 'Designed CNN-RNN neonatal EEG seizure classification and pixel-level dermoscopic skin lesion segmentation.',
    laurel: 'Clinical AI',
  },
  {
    id: 'cyber-graph-ai',
    title: 'Cybersecurity & Graph AI',
    org: 'STGAT & System Calls',
    detail: 'Built STGAT sensor anomaly models for smart grids and CNN classifiers for Android malware detection.',
    laurel: 'Security AI',
  },
];

export type Certification = { issuer: string; name: string; link: string };

export const certifications: Certification[] = [];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Python is the primary language',
    skills: [
      { name: 'Python', mono: 'Py', note: 'Primary' },
      { name: 'SQL', mono: 'Sq' },
      { name: 'MATLAB', mono: 'Mt' },
    ],
  },
  {
    id: 'frameworks',
    title: 'ML Frameworks',
    subtitle: 'Deep learning & tabular ML',
    skills: [
      { name: 'PyTorch', mono: 'Pt' },
      { name: 'TensorFlow', mono: 'Tf' },
      { name: 'Keras', mono: 'Kr' },
      { name: 'Scikit-learn', mono: 'Sk' },
      { name: 'XGBoost', mono: 'Xg' },
      { name: 'LightGBM', mono: 'Lg' },
    ],
  },
  {
    id: 'vision',
    title: 'Computer Vision',
    subtitle: 'Transformers, detection & segmentation',
    skills: [
      { name: 'Swin / CSWin', mono: 'Sw' },
      { name: 'PVT / LS-ViT', mono: 'Pv' },
      { name: 'YOLO', mono: 'Yl' },
      { name: 'U-Net', mono: 'Un' },
      { name: 'OpenCV', mono: 'Cv' },
      { name: 'STGAT', mono: 'St' },
    ],
  },
  {
    id: 'rl',
    title: 'Reinforcement Learning & NLP',
    subtitle: 'Policies & language models',
    skills: [
      { name: 'PPO', mono: 'Pp' },
      { name: 'DDQN', mono: 'Dq' },
      { name: 'Hugging Face', mono: 'Hf' },
      { name: 'NLTK / spaCy', mono: 'Nl' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Databases',
    subtitle: 'Analytics & persistence',
    skills: [
      { name: 'Pandas / NumPy', mono: 'Pd' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Power BI', mono: 'Pb' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Python: ['End-to-end ML workflows at Researcher Lyceum'],
  PyTorch: ['U-Net + Swin', 'YOLO + CSWin', 'PVT', 'STGAT', 'PPO & DDQN'],
  TensorFlow: ['CNN-RNN Neonatal EEG', 'Sequence & Time Series'],
  PPO: ['Smart Grid Load Management', 'Smart City Traffic Control'],
  DDQN: ['Smart Grid Islanding Detection'],
  STGAT: ['Smart Grid Cyber-Attack Detection'],
  'U-Net': ['Dermoscopic Skin Cancer Segmentation'],
  YOLO: ['Low-Visibility Underwater Detection'],
  MATLAB: ['LS-ViT Facial Expression Recognition'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'CS Foundations',
    period: '2019 – 2023',
    synopsis: 'Bachelor of Engineering in Computer Science at Amrita College of Engineering and Technology.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Computer Science Core',
        description: 'B.E. in Computer Science — building foundations in Python, SQL, MATLAB, data structures, and classical ML.',
        tags: ['B.E. CS', 'Python', 'SQL'],
        runtime: '2019 – 2023',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'Computer Vision & Healthcare AI',
    period: '2024 – 2025',
    synopsis: 'Joining Researcher Lyceum as an ML Engineer — delivering Vision Transformers and clinical EEG models.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Vision Transformers in Practice',
        description: 'Skin cancer segmentation (U-Net + Swin), underwater detection (YOLO + CSWin), blind restoration (PVT), and facial expression (LS-ViT).',
        tags: ['U-Net', 'Swin', 'CSWin', 'PVT'],
        runtime: 'Researcher Lyceum',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'Neonatal EEG Signal AI',
        description: 'Designed a CNN-RNN hybrid model classifying neonatal seizure patterns across multi-channel EEG signals.',
        tags: ['CNN-RNN', 'Healthcare AI'],
        runtime: 'Clinical Signals',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Deep RL, STGAT & Smart Systems',
    period: '2025 – 2026',
    synopsis: 'Graph attention for cybersecurity and reinforcement learning for real-time adaptive infrastructure.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'STGAT & Android Malware CNN',
        description: 'Built STGAT smart grid attack detection models and CNN classifiers for Android malware system call sequences.',
        tags: ['STGAT', 'CNN', 'Cybersecurity'],
        runtime: 'IoT & Security',
        palette: ocean,
      },
      {
        code: 'S03 E02',
        title: 'PPO & DDQN Adaptive Control',
        description: 'Implemented DDQN & PPO for smart grid load/islanding control, PPO for city traffic timing, and RNN for IoT crop yield forecasting.',
        tags: ['PPO', 'DDQN', 'RNN'],
        runtime: '2025 – Apr 2026',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Primary stack', title: 'PyTorch & TF', detail: '2 years end-to-end ML engineering', palette: crimson },
  { label: 'Medical vision', title: 'U-Net + Swin', detail: 'Pixel-level dermoscopic segmentation', palette: amber },
  { label: 'Smart grid AI', title: 'STGAT & PPO', detail: 'Attack detection & adaptive load control', palette: ocean },
  { label: 'Clinical signals', title: 'CNN-RNN EEG', detail: 'Multi-channel neonatal seizure detection', palette: jade },
  { label: 'Subsurface vision', title: 'YOLO + CSWin', detail: 'Low-visibility underwater detection', palette: violet },
];

export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Role',
    title: 'Machine Learning Engineer',
    lines: ['Researcher Lyceum · Apr 2024 – Apr 2026', '2 years hands-on end-to-end ML workflows'],
    chips: ['PyTorch', 'TensorFlow', 'Python'],
  },
  {
    kicker: 'Computer Vision',
    title: 'Vision Transformers',
    lines: ['Skin cancer segmentation (U-Net + Swin) · Underwater detection (YOLO + CSWin)', 'Blind restoration (PVT) · Facial micro-expressions (LS-ViT)'],
  },
  {
    kicker: 'RL & Graph AI',
    title: 'Smart Systems & Security',
    lines: ['Smart grid STGAT attack detection · DDQN & PPO load control', 'Smart city PPO traffic timing · Android malware CNN'],
  },
  {
    kicker: 'Healthcare & IoT',
    title: 'Sequence Intelligence',
    lines: ['Neonatal EEG seizure detection (CNN-RNN)', 'Smart agriculture yield prediction (RNN + IoT sensors)'],
  },
];

export type ProfileId = 'sushmita' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'sushmita',
    name: 'Gowtham',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'AI / ML Lead',
    blurb: 'Models, Vision, RL & STGAT first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Product Builder',
    blurb: 'Applied AI suite & highlights first',
    color: '#ffb547',
    order: ['originals', 'picks', 'journey', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'ML Engineer • 2 years experience', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'AI Projects', meta: `${projects.length} Flagship Suites`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Core strengths', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Domains', card: 'Core Domains', meta: `${achievements.length} Specialized Areas`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};
