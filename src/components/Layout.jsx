import { useState, useRef, useEffect } from 'react'
import { Menu, X, ArrowUpRight, Mail, MapPin, Github, Linkedin, FileText } from 'lucide-react'
import { motion as Motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { personalInfo } from '../data/portfolioData'
import ScrollRuler from './ScrollRuler'
import { useActiveSection } from '../hooks/useActiveSection'

const navItems = [
  { name: 'Home', path: 'home', code: '01' },
  { name: 'About', path: 'about', code: '02' },
  { name: 'Projects', path: 'projects', code: '03' },
  { name: 'Skills', path: 'skills', code: '04' },
  { name: 'Experience', path: 'experience', code: '05' },
  { name: 'Education', path: 'education', code: '06' },
  { name: 'Blog', path: 'blog', code: '07' },
  { name: 'Contact', path: 'contact', code: '08' },
]

const sectionLinks = navItems.filter(item => item.path !== 'contact')

const Layout = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { activeSection, scrollToSection } = useActiveSection()

  const handleNavClick = (path) => {
    scrollToSection(path)
    setIsMenuOpen(false)
  }

  const menuButton = useRef(null)
  const headerRef = useRef(null)
  useEffect(() => {
    if (!isMenuOpen) return
    const closeOutside = event => {
      if (!headerRef.current?.contains(event.target)) setIsMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const closeMenu = () => setIsMenuOpen(false)
    desktop.addEventListener('change', closeMenu)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      desktop.removeEventListener('change', closeMenu)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [isMenuOpen])

  const reducedMotion = useReducedMotion()

  return (
    <div className="min-h-screen relative font-body bg-[var(--paper)] text-[var(--ink)]">
      <header ref={headerRef}
        className="contents font-mono"
        onKeyDown={event => {
          if (event.key === 'Escape' && isMenuOpen) {
            setIsMenuOpen(false)
            menuButton.current?.focus()
          }
        }}
      >
        <div className="masthead-brand">
          <button
            onClick={() => handleNavClick('home')}
            className="flex flex-col items-center gap-2"
            aria-label="Yash Pokiya, back to top"
          >
            <span className="font-display font-bold text-[clamp(42px,3.75vw,48px)] tracking-[-0.075em] leading-none">YP<span className="text-[var(--signal)]">.</span></span>
            <span className="flex items-center text-[14px] font-medium leading-none">
              <span className="text-[var(--signal)]">~/</span>portfolio
              <span aria-hidden="true" className="ml-2 h-[1.05em] w-[0.5em] bg-[var(--signal)] motion-safe:animate-pulse" />
            </span>
          </button>
        </div>

        <div className="sticky top-0 z-[100] bg-[var(--paper)]">
          <ScrollRuler activeSection={activeSection} scrollToSection={scrollToSection} />
          <div className="masthead-nav">
            <nav aria-label="Main navigation" className="hidden lg:flex flex-1 items-center justify-between">
              {sectionLinks.map(item => (
                <button
                  key={item.path}
                  aria-current={activeSection === item.path ? 'location' : undefined}
                  onClick={() => handleNavClick(item.path)}
                  className="masthead-tab relative isolate flex flex-col items-start justify-center gap-1 transition-colors hover:text-[var(--signal)] aria-[current=location]:text-[var(--signal)]"
                >
                  {activeSection === item.path && (
                    <Motion.span
                      aria-hidden="true"
                      layoutId="section-tab"
                      className="absolute inset-0 -z-10 rounded-[0.6em] bg-[var(--signal-soft)] [clip-path:polygon(0_10px,10px_0,100%_0,100%_100%,0_100%)]"
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                    />
                  )}
                  <span aria-hidden="true" className="text-[11px] leading-none opacity-65">{item.code}</span>
                  <span className="font-semibold leading-tight uppercase">{item.name}</span>
                </button>
              ))}
            </nav>
            <button
              ref={menuButton}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden flex items-center gap-3 h-11 text-sm font-semibold uppercase hover:text-[var(--signal)]"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="shell-menu"
            >
              {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
              <span className="text-[var(--signal)] text-xs">{navItems.find(item => item.path === activeSection)?.code}</span>
              {activeSection}
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              aria-current={activeSection === 'contact' ? 'location' : undefined}
              className="group flex h-[42px] w-[clamp(120px,10vw,132px)] shrink-0 items-center justify-between bg-[var(--ink)] px-4 font-semibold uppercase leading-tight text-white transition-colors hover:bg-[var(--signal)] aria-[current=location]:bg-[var(--signal)] [clip-path:polygon(0_0,calc(100%-0.7em)_0,100%_0.7em,100%_100%,0_100%)]"
            >
              Contact <ArrowUpRight size="1.2em" className="motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          <AnimatePresence>
            {isMenuOpen && (
              <Motion.aside
                id="shell-menu"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: reducedMotion ? 0 : 0.15 }}
                className="lg:hidden absolute inset-x-0 top-full bg-[var(--paper)] max-h-[calc(100dvh-72px)] overflow-y-auto border-y border-[var(--line)]"
              >
                <nav aria-label="Mobile navigation" className="px-4 sm:px-6 py-2 divide-y divide-[var(--line)]">
                  {sectionLinks.map(item => (
                    <button
                      key={item.path}
                      onClick={() => handleNavClick(item.path)}
                      aria-current={activeSection === item.path ? 'location' : undefined}
                      className="flex items-center w-full gap-3 px-3 text-sm py-3 hover:text-[var(--signal)] aria-[current=location]:text-[var(--signal)] aria-[current=location]:bg-[var(--signal-soft)]"
                    >
                      <span className="text-[11px] tracking-wider text-[var(--signal)]">{item.code}</span>
                      <span className="font-display font-semibold text-xl">{item.name}</span>
                      <span aria-hidden="true" className="ml-auto text-xs opacity-70">~/{item.path}</span>
                    </button>
                  ))}
                </nav>
              </Motion.aside>
            )}
          </AnimatePresence>
        </div>
        <div className="masthead-info">
          <a href={`mailto:${personalInfo.email}`}><Mail />{personalInfo.email}</a>
          <span aria-hidden="true" className="hidden lg:block h-4 w-px bg-[var(--line)]" />
          <span><MapPin />{personalInfo.location}</span>
          <span aria-hidden="true" className="hidden lg:block h-4 w-px bg-[var(--line)]" />
          <div className="flex items-center gap-4 xl:gap-6">
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
            <a href={personalInfo.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={personalInfo.resumeUrl} target="_blank" rel="noreferrer" aria-label="Résumé"><FileText /></a>
          </div>
          <span aria-hidden="true" className="hidden lg:block h-4 w-px bg-[var(--line)]" />
          <small>© {new Date().getFullYear()} {personalInfo.wordmark} All Rights Reserved.</small>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10 pt-2 min-h-[calc(100vh-100px)]">
        {children}
      </main>

      {/* FOOTER */}
      <footer className="max-w-7xl mx-auto px-6 md:px-12 py-12 text-center border-t border-[var(--line)] mt-24">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--ink-soft)]">
          © 2026 YASH POKIYA // INSTRUMENT PROTOCOL v2.0
        </p>
      </footer>
    </div>
  )
}

export default Layout