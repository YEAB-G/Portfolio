import { useState } from "react";
import { motion } from "framer-motion";
import {
  Layout,
  Server,
  Wrench,
  Brain,
  Sparkles,
  Code2,
  Globe,
  Database,
  Webhook,
  GitBranch,
  Github,
  Workflow,
  Cloud,
  Terminal,
  Binary,
  FileSearch,
  FlaskConical,
  Bug,
  Cpu,
  Bot,
  MessageSquareCode,
  Layers,
  Link2,
  Search,
  Sliders,
  HardDrive,
  Wand2,
  Award,
  CheckCircle2,
  ShieldCheck,
  ListChecks,
  BarChart3,
  Table,
  FileCode2,
} from "lucide-react";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SIMPLE_ICON = "https://cdn.simpleicons.org";

const SKILL_CATEGORIES = [
  {
    title: "Frontend",
    icon: Layout,
    accent: "text-purple-300",
    badgeBg: "bg-purple-500/15 border-purple-400/30",
    skills: [
      { name: "React", iconSrc: "/reactjs.svg", icon: Code2 },
      { name: "Next.js", icon: Globe },
      { name: "JavaScript", iconSrc: "/javascript.svg", icon: FileCode2 },
      {
        name: "TypeScript",
        iconSrc: `${DEVICON}/typescript/typescript-original.svg`,
        icon: FileCode2,
      },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    accent: "text-pink-300",
    badgeBg: "bg-pink-500/15 border-pink-400/30",
    skills: [
      {
        name: "Python",
        iconSrc: `${DEVICON}/python/python-original.svg`,
        icon: Code2,
      },
      {
        name: "FastAPI",
        iconSrc: `${DEVICON}/fastapi/fastapi-original.svg`,
        icon: Webhook,
      },
      { name: "Django", icon: Server },
      { name: "Node.js", iconSrc: "/nodejs.svg", icon: Server },
      { name: "REST APIs", icon: Webhook },
      {
        name: "PostgreSQL",
        iconSrc: `${DEVICON}/postgresql/postgresql-original.svg`,
        icon: Database,
      },
      { name: "SQL", icon: Database },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    accent: "text-orange-300",
    badgeBg: "bg-orange-500/15 border-orange-400/30",
    skills: [
      {
        name: "Docker",
        iconSrc: `${DEVICON}/docker/docker-original.svg`,
        icon: Layers,
      },
      {
        name: "Git",
        iconSrc: `${DEVICON}/git/git-original.svg`,
        icon: GitBranch,
      },
      { name: "GitHub", icon: Github },
      { name: "CI/CD", icon: Workflow },
      {
        name: "Microsoft Azure",
        iconSrc: `${DEVICON}/azure/azure-original.svg`,
        icon: Cloud,
      },
      { name: "AWS", icon: Cloud },
      {
        name: "VS Code",
        iconSrc: `${DEVICON}/vscode/vscode-original.svg`,
        icon: Code2,
      },
      {
        name: "Ubuntu / WSL",
        iconSrc: `${DEVICON}/ubuntu/ubuntu-original.svg`,
        icon: Terminal,
      },
      { name: "Data Structures & Algorithms", icon: Binary },
      { name: "Code Review", icon: FileSearch },
      { name: "Software Testing", icon: FlaskConical },
      { name: "Debugging", icon: Bug },
    ],
  },
  {
    title: "AI",
    icon: Brain,
    accent: "text-indigo-300",
    badgeBg: "bg-indigo-500/15 border-indigo-400/30",
    skills: [
      { name: "Machine Learning", icon: Cpu, color: "text-cyan-300" },
      { name: "Deep Learning", icon: Brain, color: "text-purple-300" },
      { name: "NLP", icon: MessageSquareCode, color: "text-pink-300" },
      { name: "LLMs", icon: Bot, color: "text-violet-300" },
      { name: "RAG", icon: Layers, color: "text-emerald-300" },
      {
        name: "LangChain",
        iconSrc: `${SIMPLE_ICON}/langchain/34D399`,
        icon: Link2,
        color: "text-emerald-300",
      },
      { name: "Embeddings", icon: Binary, color: "text-sky-300" },
      { name: "Semantic Search", icon: Search, color: "text-blue-300" },
      {
        name: "Fine-Tuning",
        iconSrc: `${SIMPLE_ICON}/huggingface/FFD21E`,
        icon: Sliders,
        color: "text-amber-300",
      },
      { name: "Vector Databases", icon: Database, color: "text-teal-300" },
      {
        name: "FAISS",
        iconSrc: `${SIMPLE_ICON}/meta/60A5FA`,
        icon: Search,
        color: "text-blue-300",
      },
      {
        name: "pgvector",
        iconSrc: `${DEVICON}/postgresql/postgresql-original.svg`,
        icon: Database,
        color: "text-sky-300",
      },
      {
        name: "Ollama",
        iconSrc: `${SIMPLE_ICON}/ollama/FFFFFF`,
        icon: Bot,
        color: "text-gray-100",
      },
      {
        name: "llama.cpp",
        iconSrc: `${SIMPLE_ICON}/cplusplus/659AD2`,
        icon: Terminal,
        color: "text-blue-300",
      },
      { name: "Local LLM Inference", icon: HardDrive, color: "text-orange-300" },
      { name: "Prompt Engineering", icon: Wand2, color: "text-fuchsia-300" },
      { name: "RLHF", icon: Award, color: "text-yellow-300" },
      { name: "LLM Evaluation", icon: CheckCircle2, color: "text-green-300" },
      {
        name: "AI Coding Agent Evaluation",
        icon: Code2,
        color: "text-indigo-300",
      },
      { name: "Code Evaluation", icon: FileSearch, color: "text-cyan-300" },
      { name: "AI Data Annotation", icon: ListChecks, color: "text-pink-300" },
      { name: "Response Ranking", icon: Award, color: "text-amber-300" },
      {
        name: "Rubric-Based Assessment",
        icon: ListChecks,
        color: "text-violet-300",
      },
      {
        name: "Factuality & Safety Evaluation",
        icon: ShieldCheck,
        color: "text-emerald-300",
      },
      {
        name: "Instruction Following",
        icon: CheckCircle2,
        color: "text-teal-300",
      },
      {
        name: "Pandas",
        iconSrc: `${SIMPLE_ICON}/pandas/A78BFA`,
        icon: Table,
        color: "text-purple-300",
      },
      {
        name: "NumPy",
        iconSrc: `${DEVICON}/numpy/numpy-original.svg`,
        icon: BarChart3,
        color: "text-sky-300",
      },
      {
        name: "Data Processing & Analysis",
        icon: BarChart3,
        color: "text-orange-300",
      },
    ],
  },
];

const SkillsSection = () => {
  const [failedIcons, setFailedIcons] = useState({});

  const markIconFailed = (name) => {
    setFailedIcons((prev) => ({ ...prev, [name]: true }));
  };

  return (
    <section id="skills" className="max-w-6xl mx-auto">
      <motion.div
        className="space-y-4 mb-10"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
          <Sparkles className="w-4 h-4 text-purple-300" />
          <span className="text-xs text-gray-300 uppercase tracking-[0.2em]">
            Technical Expertise
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-orange-300">
            Skills
          </span>
        </h2>

        <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
          Core technologies, frameworks, and tools across full-stack
          engineering and AI/LLM development.
        </p>
      </motion.div>

      <div className="grid gap-6 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-6 space-y-4 hover:border-purple-400/40 transition-colors"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center ${category.badgeBg}`}
                >
                  <Icon className={`w-5 h-5 ${category.accent}`} />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => {
                  const FallbackIcon = skill.icon;
                  const showImg = skill.iconSrc && !failedIcons[skill.name];
                  return (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-black/30 border border-white/10 text-gray-200 hover:border-purple-400/50 transition-colors"
                    >
                      {showImg ? (
                        <img
                          src={skill.iconSrc}
                          alt=""
                          className="w-4 h-4 object-contain shrink-0"
                          loading="lazy"
                          onError={() => markIconFailed(skill.name)}
                        />
                      ) : (
                        <FallbackIcon
                          className={`w-4 h-4 shrink-0 ${skill.color || category.accent}`}
                        />
                      )}
                      <span>{skill.name}</span>
                    </span>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillsSection;
