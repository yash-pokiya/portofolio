import { motion as Motion, useReducedMotion } from 'framer-motion'
import {
  Atom, Box, Braces, Cloud, CodeXml, Container, Database, FileCode,
  FileType, GitBranch, Github, Globe, Layers, Leaf, Monitor, MonitorSmartphone,
  Network, PanelsTopLeft, Plug, Send, Server, ShieldCheck, Sparkles, SquareTerminal,
  TableProperties, Terminal, Triangle, Wind, Zap,
} from 'lucide-react'
import { skillsData } from '../data/portfolioData'
import TerminalWindow from '../components/TerminalWindow'

const skillIcons = {
  JavaScript: Braces, TypeScript: FileType, HTML5: CodeXml, CSS3: FileCode,
  SQL: Database,
  'React.js': Atom, 'Next.js': Globe, Redux: Layers, 'Redux Toolkit': Box,
  'Tailwind CSS': Wind, Bootstrap: PanelsTopLeft, 'Responsive Web Design': MonitorSmartphone,
  'Node.js': Server, 'Express.js': Network, 'REST API Development': Globe,
  'CRUD Operations': TableProperties, 'JWT Authentication': ShieldCheck, 'API Integration': Plug,
  MongoDB: Leaf, MySQL: Database, PostgreSQL: Database,
  Docker: Container, Linux: Monitor, Ubuntu: Monitor, 'Linux CLI': Terminal, Containerization: Box,
  Git: GitBranch, GitHub: Github, Vercel: Triangle,
  'VS Code': CodeXml, Postman: Send, 'Thunder Client': Zap, 'OpenAI Codex': SquareTerminal,
  'Google Antigravity': Sparkles, AWS: Cloud,
}

// Keep the typing animation stable across parent renders.
const categories = skillsData.map(category => ({
  ...category,
  lines: [{ type: 'cmd', text: category.title }],
}))

const Skills = () => {
  const reducedMotion = useReducedMotion()

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16 md:space-y-20">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[var(--line)]">
        <div className="space-y-4 max-w-2xl">
          <span className="mono-label text-[var(--signal)]">§04 // TECHNICAL MODULES</span>
          <h1 className="font-display text-4xl md:text-6xl font-black uppercase text-[var(--ink)] tracking-tight">
            Technical Skills
          </h1>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map(({ title, skills, lines }, idx) => (
          <Motion.div
            key={title}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: reducedMotion ? 0 : (idx % 2) * 0.1 }}
            className="flex min-w-0 md:last:odd:col-span-2 [&>div]:h-full"
          >
            <TerminalWindow
              title={`skills / ${String(idx + 1).padStart(2, '0')}`}
              variant="data"
              staggerDelay={(idx % 2) * 0.1}
              lines={lines}
              ariaLabel={title}
            >
              <ul className="flex flex-wrap gap-2 pt-2">
                {skills.map(skill => {
                  const Icon = skillIcons[skill] ?? CodeXml
                  return (
                    <li
                      key={skill}
                      className="inline-flex max-w-full items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-medium transition-colors duration-200 hover:border-[var(--term-prompt)]/60 hover:bg-[var(--signal)]/15"
                    >
                      <Icon aria-hidden="true" size={15} className="shrink-0 text-[var(--term-prompt)]" />
                      <span className="min-w-0 break-words">{skill}</span>
                    </li>
                  )
                })}
              </ul>
            </TerminalWindow>
          </Motion.div>
        ))}
      </div>
    </div>
  )
}

export default Skills
