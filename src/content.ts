import calculator1 from './assets/calculator-1.webp';
import calculator2 from './assets/calculator-2.webp';
import finsense1 from './assets/finsense-1.webp';
import finsense2 from './assets/finsense-2.webp';
import finsenseLogo from './assets/finsense-logo.webp';
import frutavora1 from './assets/frutavora-1.webp';
import frutavora2 from './assets/frutavora-2.webp';
import frutavoraLogo from './assets/frutavora-logo.webp';
import hju1 from './assets/hju-1.webp';
import hju2 from './assets/hju-2.webp';
import hjuLogo from './assets/hju-logo.webp';
import step1 from './assets/step-1.webp';
import step2 from './assets/step-2.webp';
import stepLogo from './assets/step-logo.svg';
import tetris1 from './assets/tetris-1.webp';
import tetris2 from './assets/tetris-2.webp';

/** Everything the site says lives in this file. Edit here, the pages follow. */
export const me = {
  name: 'Ibrahim Irfanul Haq',
  first: 'Ibrahim',
  role: 'AI & data engineer in the making',
  place: 'Surakarta, Indonesia',
  timeZone: 'Asia/Jakarta',
  status: 'Open to AI & data roles',
  email: 'ibrahimirfan.main@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ibrahimirfanulhaq/',
  github: 'https://github.com/ibrahimirfn',
  intro: ['Hello, my name is Ibrahim. I work on AI and', 'data, and I’m based in Surakarta, Indonesia.'],
  about:
    'Hello, my name is Ibrahim. I’m an Electrical Engineering student at Universitas Jenderal Soedirman who moves between hardware and software, from electricity meters in the field to machine learning in Python.',
};

export type Job = { role: string; when: string; at: string; did: string[] };

export const jobs: Job[] = [
  {
    role: 'Data Scientist Intern',
    when: 'Jun – Jul 2026',
    at: 'id/x partners × Rakamin',
    did: [
      'Analysed about 466,000 LendingClub loans and removed post-origination columns that leaked the answer.',
      'Compared three models and chose XGBoost for its small train-test gap (about 0.03) and its recall on bad loans (about 0.56).',
    ],
  },
  {
    role: 'AI Engineer Cohort',
    when: 'Jan – Jul 2026',
    at: 'Coding Camp by DBS Foundation',
    did: ['Built computer vision, NLP and deep learning projects in TensorFlow, and served models with FastAPI.'],
  },
  {
    role: 'Supervisory Board',
    when: '2026 – now',
    at: 'HMTE Unsoed',
    did: ['Guide the executive body of the Electrical Engineering student association, after serving on its staff since 2023.'],
  },
  {
    role: 'Programming Practicum Coordinator',
    when: 'Jul – Dec 2025',
    at: 'ALTE Unsoed',
    did: ['Ran the programming lab sessions for Electrical Engineering students, after a term as programming assistant.'],
  },
  {
    role: 'Energy Transaction Intern',
    when: 'Jun – Aug 2025',
    at: 'PT PLN (Persero)',
    did: [
      'Read load profiles, billing history and phasor diagrams from automatic meters to check billing accuracy.',
      'Replaced cables, SIM cards and modems in the field, and fixed failed meter commissioning.',
    ],
  },
  {
    role: 'Assistant Officer',
    when: 'Jan – Feb 2025',
    at: 'Hibrida Jaya Utama',
    did: ['Kept warehouse stock records and fulfilled orders on TikTok Shop, Tokopedia and Shopee.'],
  },
  {
    role: 'Sales Associate Intern',
    when: 'Jul 2024',
    at: 'Syngenta Indonesia',
    did: ['Presented the Cropwise digital farming platform to farmers and industry audiences.'],
  },
  {
    role: 'System Engineer Intern',
    when: 'Sep – Oct 2023',
    at: 'Soedirman Robotic Team',
    did: ['Learned UAV flight systems with ArduPilot and Mission Planner.'],
  },
];

export const skills = [
  { name: 'Python', short: 'Py', bg: '#2f6796', fg: '#ffd95a' },
  { name: 'TensorFlow', short: 'TF', bg: '#ff8a1f', fg: '#2a1200' },
  { name: 'XGBoost and scikit-learn', short: 'ML', bg: '#ffffff', fg: '#0e6ba8' },
  { name: 'Computer vision', short: 'CV', bg: '#1b1b1f', fg: '#8df0c0' },
  { name: 'NLP', short: 'Aa', bg: '#6b3fd4', fg: '#ffffff' },
  { name: 'FastAPI', short: 'API', bg: '#05917f', fg: '#ffffff' },
  { name: 'Git and GitHub', short: 'Git', bg: '#e4492b', fg: '#ffffff' },
  { name: 'Smart meters (AMR)', short: 'kWh', bg: '#ffd42e', fg: '#14213d' },
];

export const education = [
  { what: 'B.Eng. in Electrical Engineering', where: 'Universitas Jenderal Soedirman', when: '2023 – 2027 (expected)' },
  { what: 'Natural Sciences', where: 'SMA Al-Islam 1 Surakarta', when: '2020 – 2023' },
];

export const awards = [
  'Ahli K3 Umum (general safety expert), BNSP, 2026',
  'Data Scientist Project-Based Internship, id/x partners × Rakamin, graded Qualified, 2026',
  'Membangun Proyek Deep Learning Tingkat Mahir, Dicoding',
  'Data Analysis with Python, freeCodeCamp',
  'Guest speaker, Cropwise Digital Platform, Syngenta Indonesia',
  'Staff of the Year, HMTE Unsoed',
];

export const languages = 'Bahasa Indonesia (native), English (CEFR B2)';

export type Art = 'credit' | 'sentiment';
export type Visual = { image: string; alt: string; pixel?: boolean } | { art: Art };
type Section = { title: string; text: string };

export type Work = {
  id: string;
  name: string;
  full: string;
  kind: string;
  hint: string;
  color: string;
  icon: { image: string; full?: boolean } | { glyph: 'credit' | 'sentiment' | 'percent' | 'tetris' };
  cover: Visual;
  facts: [string, string][];
  overview: Section;
  challenge: Section;
  did: Section;
  outcome: Section;
  visuals: Visual[];
  /** Leave out when the repository is private. */
  code?: string;
};

export const works: Work[] = [
  {
    id: 'finsense',
    name: 'FinSense',
    full: 'FinSense',
    kind: 'AI Engineering',
    hint: 'a cashier you can talk to',
    color: '#06304d',
    icon: { image: finsenseLogo },
    cover: { image: finsense1, alt: 'FinSense landing page with the headline “Cerdas untuk Pertumbuhan UMKM Anda”' },
    facts: [['Role', 'AI Engineer'], ['Team', '6 people'], ['Year', '2026'], ['Tools', 'TensorFlow, FastAPI']],
    overview: {
      title: 'A finance assistant for small shops.',
      text: 'FinSense helps small Indonesian businesses record sales, watch their stock and see what income to expect. It was our capstone project for Coding Camp 2026, built by two AI engineers, two data scientists and two full-stack developers.',
    },
    challenge: {
      title: 'Typing is slow when the shop is full.',
      text: 'Shop owners struggle to record each sale as it happens, so stock runs out unnoticed and income is hard to predict. Entering a sale had to be quicker than filling in a form, and the forecasts had to come from the shop’s own records.',
    },
    did: {
      title: 'Voice input and forecasts behind one service.',
      text: 'I was one of the two AI engineers. Our Python service takes a spoken product name and matches it to one of 121 products. It also runs the models that forecast daily income, suggest restocks and find the best sellers. FastAPI serves them to the web app.',
    },
    outcome: {
      title: 'A working app, from till to forecast.',
      text: 'The finished app has a voice-enabled till, a dashboard, stock and debt tracking, and AI suggestions. If the AI service is offline, the rest of the app keeps working.',
    },
    visuals: [
      { image: finsense1, alt: 'FinSense landing page' },
      { image: finsense2, alt: 'FinSense section explaining the voice cashier and AI support' },
    ],
    code: 'https://github.com/ibrahimirfn/finsense-skripsi',
  },
  {
    id: 'credit-risk',
    name: 'Credit risk',
    full: 'Credit risk prediction',
    kind: 'Data Science',
    hint: 'spotting bad loans early',
    color: '#0f4a3c',
    icon: { glyph: 'credit' },
    cover: { art: 'credit' },
    facts: [['Role', 'Data Scientist Intern'], ['With', 'id/x partners × Rakamin'], ['Time', 'Jun – Jul 2026'], ['Tools', 'Python, XGBoost']],
    overview: {
      title: 'Which loans will go bad?',
      text: 'A lender wants to know how risky a loan is at the moment someone applies. I worked with 466,285 LendingClub loans from 2007 to 2014 and sorted them into three classes that follow Indonesian banking standards: performing, watch list and non-performing.',
    },
    challenge: {
      title: 'A score that looks too good.',
      text: 'Many solutions to this task report a ROC-AUC near 0.98, because they keep columns that only exist after the loan has started, such as the last payment. I removed those columns. The score fell to a realistic 0.66 to 0.68, and the model can be used on a new application.',
    },
    did: {
      title: 'Three models, one honest comparison.',
      text: 'I built features for past delinquency and debt burden, put all the preparation inside one pipeline, and weighted the classes because only 11% of loans are bad. Then I compared Logistic Regression, Random Forest and XGBoost on 93,257 held-out loans.',
    },
    outcome: {
      title: 'XGBoost, for its stability.',
      text: 'Random Forest caught slightly more bad loans but overfitted badly. XGBoost caught 56% of them with a train-test gap of only 0.03, so I recommended it. The watch-list class stayed almost impossible to predict, because it holds under 1% of the data. The project was graded Qualified.',
    },
    visuals: [{ art: 'credit' }],
    code: 'https://github.com/ibrahimirfn/Final-Project-id-x-partner',
  },
  {
    id: 'sentiment',
    name: 'Sentiment',
    full: 'Game review sentiment',
    kind: 'Natural Language Processing',
    hint: 'reading 15,285 game reviews',
    color: '#ffcf3f',
    icon: { glyph: 'sentiment' },
    cover: { art: 'sentiment' },
    facts: [['Data', '15,285 reviews'], ['Year', '2026'], ['Tools', 'scikit-learn, Sastrawi']],
    overview: {
      title: 'What do players really think?',
      text: 'I collected 15,285 Indonesian Google Play reviews of War Thunder Mobile and trained models that label each one as positive, neutral or negative.',
    },
    challenge: {
      title: 'Players don’t write like textbooks.',
      text: 'The reviews are full of slang and abbreviations, such as “yg” for “yang” and “klo” for “kalau”. None of them came with a sentiment label either.',
    },
    did: {
      title: 'Clean the slang, then compare.',
      text: 'I wrote a cleaning step that expands slang and removes noise, labelled the reviews with an Indonesian sentiment lexicon, and turned the text into TF-IDF features. I trained Logistic Regression, a support vector machine and Random Forest on the same split.',
    },
    outcome: {
      title: 'The support vector machine came first.',
      text: 'It reached 87.6% accuracy on 2,396 held-out reviews, ahead of Logistic Regression at 86.2% and Random Forest at 86.1%. The labels come from a lexicon, so the score shows how well the model learned those rules.',
    },
    visuals: [{ art: 'sentiment' }],
    code: 'https://github.com/ibrahimirfn/analisis_sentimen',
  },
  {
    id: 'step',
    name: 'STEP',
    full: 'Latihan STEP',
    kind: 'Learning App',
    hint: 'English practice, bit by bit',
    color: '#ff9fd2',
    icon: { image: stepLogo, full: true },
    cover: { image: step1, alt: 'Latihan STEP home page with 258 practice questions in 22 skills' },
    facts: [['Questions', '258'], ['Year', '2026'], ['Tools', 'HTML, CSS, JavaScript'], ['Language', 'Bahasa Indonesia']],
    overview: {
      title: 'Practice for the campus English test.',
      text: 'STEP is the English proficiency test at Universitas Jenderal Soedirman. Latihan STEP is an independent practice site for it, with 258 original questions across listening, structure and reading. Every answer is explained in Indonesian.',
    },
    challenge: {
      title: 'Studying a little, every day.',
      text: 'A thick preparation book is easy to put off, and an answer key doesn’t tell you why you were wrong. Listening practice normally needs audio files too, which make a site heavier to build and share.',
    },
    did: {
      title: 'Short lessons that explain mistakes.',
      text: 'The questions follow 22 skills, so each session stays small. Streaks, points and a daily goal help build the habit. Wrong answers go into a notebook that brings them back after three days. For listening, the browser reads the conversations aloud, so no audio files are needed.',
    },
    outcome: {
      title: 'A full practice site with nothing to install.',
      text: 'It also has a timed simulation, grammar summaries and a dark mode. There is no account: progress stays in the learner’s own browser. It is not an official site of the university’s language centre.',
    },
    visuals: [
      { image: step1, alt: 'Latihan STEP home page' },
      { image: step2, alt: 'A Latihan STEP question after checking the answer, with the explanation below' },
    ],
  },
  {
    id: 'hju',
    name: 'HJU',
    full: 'Hibrida Jaya Utama',
    kind: 'Web Development',
    hint: 'a home for a farm supplier',
    color: '#1f7a45',
    icon: { image: hjuLogo },
    cover: { image: hju1, alt: 'Hibrida Jaya Utama home page over a photo of farmers at sunrise' },
    facts: [['Role', 'Web developer'], ['Client', 'PT Hibrida Jaya Utama'], ['Year', '2025'], ['Tools', 'React, Tailwind CSS']],
    overview: {
      title: 'A company website for a farm supplier.',
      text: 'PT Hibrida Jaya Utama sells seed and crop protection products to farmers in Central Java. I worked there as an assistant officer in early 2025 and built this company profile site.',
    },
    challenge: {
      title: 'A catalogue and a company story in one place.',
      text: 'Visitors need to see who the company is and which products it carries. The site had to hold both without sending people through many pages.',
    },
    did: {
      title: 'One page, with a filterable catalogue.',
      text: 'I built it in React with TypeScript. The page moves from the company introduction to its priorities, news, a product catalogue with filters, and a contact form.',
    },
    outcome: {
      title: 'Ready to deploy in two ways.',
      text: 'The site builds to static files for GitHub Pages through an automated workflow, and it also runs in a Docker container.',
    },
    visuals: [
      { image: hju1, alt: 'Hibrida Jaya Utama home page' },
      { image: hju2, alt: 'Company priorities section with a greenhouse photo' },
    ],
    code: 'https://github.com/ibrahimirfn/HJU',
  },
  {
    id: 'frutavora',
    name: 'Frutavora',
    full: 'Frutavora',
    kind: 'Web Development',
    hint: 'smoothie bowls in Yogyakarta',
    color: '#ffd2ec',
    icon: { image: frutavoraLogo, full: true },
    cover: { image: frutavora1, alt: 'Frutavora home page with smoothie bowls and the headline “Sweet Dessert For Your Mood”' },
    facts: [['Client', 'Frutavora, Yogyakarta'], ['Year', '2026'], ['Tools', 'React, TypeScript, Tailwind CSS']],
    overview: {
      title: 'A website for a smoothie bowl shop.',
      text: 'Frutavora sells smoothie bowls, fresh juice and fruit ice cream on Jalan Damai in Yogyakarta. The site shows the menu and tells people where to find the shop.',
    },
    challenge: {
      title: 'The fruit has to do the selling.',
      text: 'The shop sells in person and through delivery apps, so a visitor should see what looks good first. The way to order or visit should then be easy to find.',
    },
    did: {
      title: 'A photo menu you can swipe.',
      text: 'I built a single page around the shop’s own photos and its bright pink. The menu is a row of 17 large cards that you swipe through, from bowls and smoothies to rujak. Each card lists the ingredients and the size.',
    },
    outcome: {
      title: 'From craving to directions on one page.',
      text: 'The page brings together the menu, opening hours, a map and a link to order on GoFood. The code is private.',
    },
    visuals: [
      { image: frutavora1, alt: 'Frutavora home page' },
      { image: frutavora2, alt: 'Frutavora menu with a row of smoothie bowl cards' },
    ],
  },
  {
    id: 'calculator',
    name: 'Profit calculator',
    full: 'Marketplace profit calculator',
    kind: 'Web Tool',
    hint: 'what do sellers really keep?',
    color: '#d9d8f7',
    icon: { glyph: 'percent' },
    cover: { image: calculator1, alt: 'Marketplace profit calculator showing fees and net profit in rupiah' },
    facts: [['Year', '2026'], ['Tools', 'JavaScript, Tailwind CSS'], ['Language', 'Bahasa Indonesia']],
    overview: {
      title: 'What is left after the fees?',
      text: 'Online marketplaces take many small cuts from every sale. This calculator adds them up and shows a seller the profit and margin that remain.',
    },
    challenge: {
      title: 'Ten fees, one answer.',
      text: 'Admin, free shipping, promotions, vouchers, affiliates, ads and packing each take a share. Some are a percentage and some are a fixed amount, so the real margin is hard to work out by hand.',
    },
    did: {
      title: 'Two calculators that work both ways.',
      text: 'The first starts from a selling price and shows the profit. The second starts from the margin you want and gives the price to charge. Results update as you type, and a short tip warns you when the margin is thin.',
    },
    outcome: {
      title: 'One file, no installation.',
      text: 'The whole tool is a single web page that opens in any browser. It also has an optional Gemini feature for written advice, which needs an API key.',
    },
    visuals: [
      { image: calculator1, alt: 'Profit calculator with cost inputs and a summary' },
      { image: calculator2, alt: 'Selling price calculator with a target margin of 20 percent' },
    ],
    code: 'https://github.com/ibrahimirfn/calculator-profit',
  },
  {
    id: 'tetris',
    name: 'Tetris',
    full: 'Tetris',
    kind: 'Game Programming',
    hint: 'where the coding began',
    color: '#2b2a86',
    icon: { glyph: 'tetris' },
    cover: { image: tetris1, alt: 'Tetris game in progress with a score of 97', pixel: true },
    facts: [['Type', 'Course project'], ['Year', '2024'], ['Tools', 'Python, Pygame']],
    overview: {
      title: 'The classic, written in Python.',
      text: 'This was the final assignment for my programming practicum at university. A year later I was helping to run that practicum.',
    },
    challenge: {
      title: 'Many small rules at once.',
      text: 'Pieces have to rotate without passing through walls, full rows have to clear, and the game has to keep its pace while it reads the keyboard.',
    },
    did: {
      title: 'Each idea in its own class.',
      text: 'The grid, the blocks, their positions and the game itself are separate classes. Around them sit a menu, a pause key, three difficulty levels and a saved high score.',
    },
    outcome: {
      title: 'A complete game in about 600 lines.',
      text: 'It plays from menu to game over, with music and a preview of the next piece.',
    },
    visuals: [
      { image: tetris1, alt: 'Tetris game in progress', pixel: true },
      { image: tetris2, alt: 'Tetris main menu', pixel: true },
    ],
    code: 'https://github.com/ibrahimirfn/tetris',
  },
];
