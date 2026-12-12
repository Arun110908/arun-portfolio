import React, { lazy, Suspense, useMemo, useState } from 'react';
import { useCinematicMotion } from './CinematicExperience';

const CinematicBackdrop = lazy(() => import('./CinematicBackdrop'));
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  Send,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';

const WHATSAPP_NUMBER = '919043680807';
const WHATSAPP_DISPLAY = '+91 90436 80807';
const GITHUB_URL = 'https://github.com/Arun110908';
const LINKEDIN_URL = 'https://www.linkedin.com/in/arun-m-aa2b9128a';

interface ProjectItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  problem: string;
  architecture: string;
  techStack: string[];
  disclaimer?: string;
  repoUrl: string;
}

interface InternshipItem {
  id: string;
  role: string;
  organization: string;
  focus: string;
  highlights: string[];
}

interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: 'Machine Learning' | 'Academic & Workshops';
  note: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'arshab-10',
    title: 'ARSHAB 10.0',
    badge: 'Flagship Ecosystem',
    summary:
      'Flagship AI learning ecosystem built to structure concept mastery, guided practice, and modular learning workflows.',
    problem:
      'Students often jump across scattered tutorials without structured progression, active recall, or unified learning checkpoints.',
    architecture:
      'Organized as an end-to-end learning hub with modular topic flows, structured prompts/guidance, and iterative feature refinement.',
    techStack: ['Python', 'AI Workflows', 'TypeScript', 'React', 'Prompt Engineering'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'ai-health-report-analyzer',
    title: 'AI Health Report Analyzer',
    badge: 'Applied AI',
    summary:
      'Assists users in parsing and understanding health report summaries through structured AI-assisted explanations.',
    problem:
      'Raw clinical lab terminology and dense report formats can be intimidating or confusing for everyday readers.',
    architecture:
      'Extracts key report sections and produces plain-language structured summaries while surfacing clear guidance to consult qualified doctors.',
    techStack: ['Python', 'Machine Learning', 'NLP / LLMs', 'Data Processing'],
    disclaimer:
      'Informational aid only — not a medical diagnosis or substitute for licensed clinical advice.',
    repoUrl: GITHUB_URL,
  },
  {
    id: 'disaster360',
    title: 'Disaster360',
    badge: 'Resilience & Response',
    summary:
      'Situational awareness and response support concept focused on rapid information triage during emergencies.',
    problem:
      'During disruptive events, fragmented updates slow down coordination and clear action prioritization.',
    architecture:
      'Structures incident signals, hazard categories, and response checklists into an accessible operational view.',
    techStack: ['Python', 'Data Analysis', 'Web UI', 'System Design'],
    repoUrl: GITHUB_URL,
  },
  {
    id: 'coolpredict-x',
    title: 'CoolPredict X',
    badge: 'Local Pre-Release Build',
    summary:
      'Predictive modeling and analytics workflow currently maintained as a local pre-release build.',
    problem:
      'Forecasting thermal/cooling behavior requires testing feature pipelines and model baselines before public release.',
    architecture:
      'Local experimentation pipeline for data preprocessing, baseline regression/classification evaluation, and iterative tuning.',
    techStack: ['Python', 'NumPy / Pandas', 'Scikit-learn', 'Local Pre-Release'],
    repoUrl: GITHUB_URL,
  },
];

const INTERNSHIPS: InternshipItem[] = [
  {
    id: 'dlk',
    role: 'Machine Learning & Software Intern',
    organization: 'DLK Software Solutions',
    focus: 'Hands-on ML fundamentals, data handling, and applied software workflows.',
    highlights: [
      'Worked on practical machine learning workflows and structured problem solving.',
      'Connected classroom ML concepts with real dataset preparation and model evaluation.',
    ],
  },
  {
    id: 'candid',
    role: 'AI & Software Development Intern',
    organization: 'Candid Techno Solutions',
    focus: 'Practical application building, structured coding habits, and collaborative delivery.',
    highlights: [
      'Contributed to software and AI-oriented tasks with emphasis on clean execution.',
      'Gained exposure to practical debugging, iterative updates, and team workflows.',
    ],
  },
  {
    id: 'shiash',
    role: 'Python & AI Intern',
    organization: 'Shiash Info Tech',
    focus: 'Python scripting, foundational AI/ML concepts, and task-based implementation.',
    highlights: [
      'Built hands-on familiarity with Python workflows and applied AI mini-modules.',
      'Practiced breaking requirements into clear, testable implementation steps.',
    ],
  },
];

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'shiksha-ml-1',
    title: 'Machine Learning Certification — Track I',
    issuer: 'Shiksha Vertex',
    category: 'Machine Learning',
    note: 'Foundational machine learning concepts, supervised workflows, and model evaluation.',
  },
  {
    id: 'shiksha-ml-2',
    title: 'Machine Learning Certification — Track II',
    issuer: 'Shiksha Vertex',
    category: 'Machine Learning',
    note: 'Extended practical ML modules covering applied modeling and workflow execution.',
  },
  {
    id: 'dlk-ml-workshop',
    title: 'Machine Learning Workshop',
    issuer: 'DLK Software Solutions',
    category: 'Academic & Workshops',
    note: 'Hands-on workshop session on practical machine learning implementation.',
  },
  {
    id: 'nptel-iitr',
    title: 'NPTEL Course Certification (55% Score)',
    issuer: 'NPTEL / IIT Roorkee',
    category: 'Academic & Workshops',
    note: 'Verified academic course completion with a 55% consolidated score.',
  },
];

const HANDS_ON_TOOLS = [
  'Python',
  'Machine Learning',
  'Data Preprocessing & EDA',
  'Git & GitHub',
  'TypeScript & React',
  'Prompt & AI Workflows',
];

const COURSEWORK_EXPOSURE = [
  'Artificial Intelligence Engineering',
  'Vector Calculus & Complex Functions',
  'Differential Equations & Linear Algebra',
  'Algorithms & Data Structures',
  'Probability & Statistical Foundations',
];

const EXPLORATION_AREAS = [
  'Applied LLM & Agentic Workflows',
  'Model Evaluation & Reliability',
  'Full-Stack AI Web Applications',
  'Production Deployment & Automation',
];

function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function App() {
  useCinematicMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [certFilter, setCertFilter] = useState<'All' | 'Machine Learning' | 'Academic & Workshops'>('All');
  const [certSearch, setCertSearch] = useState('');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedBio, setCopiedBio] = useState(false);

  const [senderName, setSenderName] = useState('');
  const [senderRole, setSenderRole] = useState('');
  const [inquiryType, setInquiryType] = useState('Internship / Job Opportunity');
  const [messageBody, setMessageBody] = useState('');

  const filteredCertificates = useMemo(() => {
    return CERTIFICATES.filter((cert) => {
      const matchesCategory = certFilter === 'All' || cert.category === certFilter;
      const q = certSearch.trim().toLowerCase();
      const matchesSearch =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        cert.note.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [certFilter, certSearch]);

  const composedWhatsAppMessage = useMemo(() => {
    const lines = [
      'Hi Arun, I found your portfolio and wanted to connect.',
      senderName.trim() ? `Name: ${senderName.trim()}` : null,
      senderRole.trim() ? `Organization/Role: ${senderRole.trim()}` : null,
      `Topic: ${inquiryType}`,
      messageBody.trim() ? `Message: ${messageBody.trim()}` : null,
    ].filter(Boolean);
    return lines.join('\n');
  }, [senderName, senderRole, inquiryType, messageBody]);

  const handleWhatsAppFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(buildWhatsAppUrl(composedWhatsAppMessage), '_blank', 'noopener,noreferrer');
  };

  const linkedinSummary =
    'B.Tech Artificial Intelligence Engineering student (New Prince Shri Bhavani College of Engineering and Technology, Anna University affiliated) building practical AI & ML applications including ARSHAB 10.0, AI Health Report Analyzer, Disaster360, and CoolPredict X. Experienced across internships at DLK Software Solutions, Candid Techno Solutions, and Shiash Info Tech.';

  const handleCopyBio = async () => {
    try {
      await navigator.clipboard.writeText(linkedinSummary);
      setCopiedBio(true);
      setTimeout(() => setCopiedBio(false), 2000);
    } catch {
      setCopiedBio(false);
    }
  };

  return (
    <div className="cinematic-root min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      <Suspense fallback={null}><CinematicBackdrop /></Suspense>
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <Terminal className="h-4 w-4" />
            </span>
            <span>Arun M.</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a href="#journey" className="transition hover:text-emerald-400">Journey</a>
            <a href="#skills" className="transition hover:text-emerald-400">Skills</a>
            <a href="#projects" className="transition hover:text-emerald-400">Projects</a>
            <a href="#experience" className="transition hover:text-emerald-400">Internships</a>
            <a href="#certifications" className="transition hover:text-emerald-400">Certifications</a>
            <a href="#contact" className="transition hover:text-emerald-400">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              <FileText className="h-3.5 w-3.5 text-emerald-400" />
              Resume
            </button>
            <a
              href={buildWhatsAppUrl('Hi Arun! I visited your portfolio and would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-slate-800/70 py-16 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.12),transparent_50%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              AI Engineer • Machine Learning • Software Developer
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building practical AI &amp; software systems from concept to code.
            </h1>

            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              I&apos;m <strong className="font-semibold text-white">Arun M.</strong>, pursuing a B.Tech in
              Artificial Intelligence Engineering at{' '}
              <span className="text-slate-100">
                New Prince Shri Bhavani College of Engineering and Technology
              </span>{' '}
              (Anna University affiliated). Creator of <span className="font-medium text-emerald-300">ARSHAB 10.0</span>,
              AI Health Report Analyzer, Disaster360, and CoolPredict X.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Explore Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Hi Arun! I saw your portfolio and want to discuss an opportunity.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                Message on WhatsApp
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
              >
                <Code2 className="h-4 w-4 text-emerald-400" />
                GitHub
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
              >
                <Globe className="h-4 w-4 text-sky-400" />
                LinkedIn
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="h-4 w-4 text-emerald-400" />
                B.Tech AI Engineering • Anna University Affiliated
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-400" />
                Chennai, Tamil Nadu, India
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                Direct WhatsApp: {WHATSAPP_DISPLAY}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section id="journey" className="border-b border-slate-800/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-2 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                MY JOURNEY — FROM LEARNING TO BUILDING
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Turning engineering study into real, working software.
              </h2>
            </div>
            <div className="space-y-4 leading-relaxed text-slate-300 lg:col-span-7">
              <p>
                My approach centers on learning fundamentals—from Python logic and machine learning pipelines to
                applied mathematics—and immediately testing them inside real builds rather than stopping at theory.
              </p>
              <p>
                Across internships at <strong className="text-white">DLK Software Solutions</strong>,{' '}
                <strong className="text-white">Candid Techno Solutions</strong>, and{' '}
                <strong className="text-white">Shiash Info Tech</strong>, alongside projects like{' '}
                <strong className="text-white">ARSHAB 10.0</strong>, I focus on clarity, structured workflows, and
                honest iteration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Architecture */}
      <section id="skills" className="border-b border-slate-800/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              CAPABILITIES &amp; FOCUS
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Transparent Technical Skill Architecture
            </h2>
            <p className="text-sm text-slate-400">
              Separating active hands-on tools from academic coursework and active exploration areas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-4 flex items-center gap-2.5 text-emerald-400">
                <Wrench className="h-5 w-5" />
                <h3 className="font-semibold text-white">Hands-On Development</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {HANDS_ON_TOOLS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-4 flex items-center gap-2.5 text-sky-400">
                <BookOpen className="h-5 w-5" />
                <h3 className="font-semibold text-white">Academic Coursework Exposure</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {COURSEWORK_EXPOSURE.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <div className="mb-4 flex items-center gap-2.5 text-amber-400">
                <Cpu className="h-5 w-5" />
                <h3 className="font-semibold text-white">Technical Exploration</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {EXPLORATION_AREAS.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="border-b border-slate-800/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                SELECTED WORK
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Projects &amp; Builds
              </h2>
            </div>
            <p className="text-sm text-slate-400">
              Click any project card to inspect problem scope and architecture notes.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-emerald-500/40 hover:bg-slate-900"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <FolderGit2 className="h-5 w-5 text-emerald-400" />
                    <h3 className="text-lg font-semibold text-white group-hover:text-emerald-300">
                      {project.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-800/90 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                    {project.badge}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                {project.disclaimer && (
                  <div className="mb-4 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                    <span>{project.disclaimer}</span>
                  </div>
                )}

                <div className="mb-4 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-slate-800/80 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs font-medium text-emerald-400">
                  <span>View Architecture &amp; Details</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Internships Section */}
      <section id="experience" className="border-b border-slate-800/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-10 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              INDUSTRY EXPOSURE
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Internships
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {INTERNSHIPS.map((intern) => (
              <div
                key={intern.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
              >
                <div>
                  <div className="mb-3 flex items-center gap-2 text-emerald-400">
                    <Briefcase className="h-4 w-4" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      Internship
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{intern.organization}</h3>
                  <p className="mt-0.5 text-sm font-medium text-emerald-300/90">{intern.role}</p>
                  <p className="mt-3 text-sm text-slate-300">{intern.focus}</p>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-400">
                    {intern.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="border-b border-slate-800/70 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                CREDENTIALS &amp; LEARNING
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Certifications &amp; Workshops
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={certSearch}
                  onChange={(e) => setCertSearch(e.target.value)}
                  placeholder="Search certificates..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-900 py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-emerald-500 focus:outline-none sm:w-60"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['All', 'Machine Learning', 'Academic & Workshops'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setCertFilter(tab)}
                    className={`rounded-xl px-3 py-2 text-xs font-medium transition ${
                      certFilter === tab
                        ? 'bg-emerald-500 font-semibold text-slate-950'
                        : 'border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredCertificates.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
              No matching certificates found for &ldquo;{certSearch}&rdquo;.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2">
              {filteredCertificates.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <Award className="h-4 w-4" />
                      {cert.issuer}
                    </span>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white">{cert.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-400">{cert.note}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Direct Contact & WhatsApp Router */}
      <section id="contact" className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                DIRECT CONTACT
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Send a message straight to my WhatsApp.
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Whether you&apos;re reaching out about internships, AI/ML collaborations, projects, or
                general inquiries, fill out the form to open a pre-filled WhatsApp chat directly with me.
              </p>

              <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 text-sm">
                <a
                  href={buildWhatsAppUrl('Hi Arun! I wanted to connect regarding your portfolio.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl bg-emerald-500/10 p-3 text-emerald-300 ring-1 ring-emerald-500/30 transition hover:bg-emerald-500/20"
                >
                  <span className="flex items-center gap-2.5 font-medium">
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    WhatsApp ({WHATSAPP_DISPLAY})
                  </span>
                  <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-200 transition hover:border-slate-700"
                >
                  <span className="flex items-center gap-2.5">
                    <Code2 className="h-4 w-4 text-emerald-400" />
                    github.com/Arun110908
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-slate-200 transition hover:border-slate-700"
                >
                  <span className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-sky-400" />
                    LinkedIn Profile
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleWhatsAppFormSubmit}
                className="space-y-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g., Priya / Recruiter"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-300">
                      Company / Role (Optional)
                    </label>
                    <input
                      type="text"
                      value={senderRole}
                      onChange={(e) => setSenderRole(e.target.value)}
                      placeholder="e.g., AI Team Lead"
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Inquiry Type
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-emerald-500 focus:outline-none"
                  >
                    <option>Internship / Job Opportunity</option>
                    <option>AI / ML Project Collaboration</option>
                    <option>Hackathon / Technical Discussion</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Write your message here..."
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
                  <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    WhatsApp Message Preview
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-slate-300">
                    {composedWhatsAppMessage}
                  </pre>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  <Send className="h-4 w-4" />
                  Send Directly on WhatsApp ({WHATSAPP_DISPLAY})
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-8 text-xs text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Arun M. • AI Engineer &amp; Software Developer</p>
          <div className="flex items-center gap-5">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
            <a
              href={buildWhatsAppUrl('Hi Arun!')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Button */}
      <a
        href={buildWhatsAppUrl('Hi Arun! Reaching out from your portfolio.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Arun on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/60 transition hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                  {selectedProject.badge}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300">
              <p>{selectedProject.summary}</p>
              <div>
                <h4 className="font-semibold text-white">Problem Context</h4>
                <p className="mt-1 text-slate-400">{selectedProject.problem}</p>
              </div>
              <div>
                <h4 className="font-semibold text-white">Approach &amp; Architecture</h4>
                <p className="mt-1 text-slate-400">{selectedProject.architecture}</p>
              </div>
              {selectedProject.disclaimer && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <span>{selectedProject.disclaimer}</span>
                </div>
              )}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-slate-800 px-2.5 py-1 text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-4">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-700"
              >
                <Code2 className="h-4 w-4" />
                View GitHub
              </a>
              <a
                href={buildWhatsAppUrl(`Hi Arun! I checked out ${selectedProject.title} on your portfolio and wanted to discuss it.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Resume & LinkedIn Bio Modal */}
      {resumeOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setResumeOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-slate-900 p-6 text-slate-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Resume Snapshot &amp; LinkedIn Bio</h3>
              </div>
              <button
                type="button"
                onClick={() => setResumeOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-5 text-sm">
              <div>
                <h4 className="text-xl font-bold text-white">Arun M.</h4>
                <p className="text-emerald-400">AI Engineer • Machine Learning • Software Developer</p>
                <p className="mt-1 text-xs text-slate-400">
                  B.Tech AI Engineering — New Prince Shri Bhavani College of Engineering and Technology (Anna University Affiliated) • WhatsApp: {WHATSAPP_DISPLAY}
                </p>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    LinkedIn Summary
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBio}
                    className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-xs text-emerald-300 hover:bg-slate-700"
                  >
                    {copiedBio ? <Check className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
                    {copiedBio ? 'Copied' : 'Copy Bio'}
                  </button>
                </div>
                <p className="rounded-xl border border-slate-800 bg-slate-950 p-3 text-xs leading-relaxed text-slate-300">
                  {linkedinSummary}
                </p>
              </div>

              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Key Projects
                </h5>
                <p className="mt-1 text-xs text-slate-300">
                  ARSHAB 10.0, AI Health Report Analyzer, Disaster360, CoolPredict X (Local Pre-Release).
                </p>
              </div>

              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Internships
                </h5>
                <p className="mt-1 text-xs text-slate-300">
                  DLK Software Solutions • Candid Techno Solutions • Shiash Info Tech
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-slate-200"
              >
                <Download className="h-4 w-4" />
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
