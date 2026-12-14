import { motion as Motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { heroData, personalInfo, projectsData, skillsData } from '../data/portfolioData'

const Home = () => {
  const reducedMotion = useReducedMotion()
  const reveal = {
    initial: reducedMotion ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55 },
  }

  return (
    <div className="portfolio-hero">
      <Motion.div {...reveal} className="portfolio-hero-copy">
        <p className="flex items-center gap-3 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--ink-soft)]">
          <span className="size-1.5 shrink-0 rounded-full bg-[var(--signal)]" />
          {heroData.roleTag}
        </p>
        <h1 className="portfolio-hero-heading">
          Building<br />
          digital products<br />
          that solve<br />
          <em className="font-normal text-[var(--signal)]">real problems.</em>
        </h1>
        <p className="portfolio-hero-description">
          {personalInfo.title} crafting web applications with clean code, thoughtful interfaces and a focus on real-world use.
        </p>
        <div className="flex flex-wrap gap-3 sm:gap-5 mt-7">
          <a href="#projects" className="portfolio-hero-button bg-[var(--ink)] text-white hover:bg-[var(--signal)]">
            View projects <ArrowUpRight size={17} />
          </a>
          <a href="#contact" className="portfolio-hero-button border border-[var(--ink)] hover:border-[var(--signal)] hover:text-[var(--signal)]">
            Get in touch <Mail size={16} />
          </a>
        </div>
        <dl className="portfolio-hero-facts">
          <div><dt>{String(projectsData.length).padStart(2, '0')}</dt><dd>Featured projects</dd></div>
          <div><dt>{skillsData.flatMap(category => category.skills).length}</dt><dd>Technologies & tools</dd></div>
          <div><dt>6 months</dt><dd>Internship completed</dd></div>
        </dl>
      </Motion.div>

      <Motion.figure {...reveal} transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.12 }} className="portfolio-hero-portrait">
        <div aria-hidden="true" className="portfolio-hero-shape" />
        <span aria-hidden="true" className="absolute top-[8%] left-0 size-5 border-l border-t border-[var(--ink)]" />
        <pre aria-hidden="true" className="portfolio-hero-stack absolute top-[10%] left-3 z-[1] text-[10px] sm:text-xs font-mono leading-relaxed text-[var(--ink-soft)]">{'{\n  React\n  Node.js\n  Express\n  MongoDB\n  MySQL\n}'}</pre>
        <span aria-hidden="true" className="absolute right-0 top-[15%] z-[3] border border-[var(--ink)] bg-[var(--paper)] px-4 py-2 text-xs font-mono font-semibold">&gt; YP.EXE<span className="text-[var(--signal)]">_</span></span>
        <img
          src="/images/yash-cutout.png"
          alt="Yash Pokiya, Full Stack Developer"
          width="944"
          height="1667"
          fetchPriority="high"
          className="portfolio-hero-cutout"
        />
        <figcaption className="portfolio-hero-caption">
          <span className="block font-mono text-sm font-bold uppercase">{personalInfo.name}</span>
          <span className="mt-1 block font-mono text-[10px] uppercase tracking-wider">{personalInfo.title}</span>
          <span aria-hidden="true" className="absolute right-0 top-1/2 size-2 bg-[var(--signal)]" />
        </figcaption>
        <span aria-hidden="true" className="absolute bottom-3 right-0 size-5 border-r border-b border-[var(--ink)]" />
      </Motion.figure>
    </div>
  )
}

export default Home
