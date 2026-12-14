import { useState, useEffect } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { personalInfo } from '../data/portfolioData'

const stages = ['Identity', 'Selected work', 'Experience', 'Ready']
const DURATION = 3200

const IntroLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const start = performance.now()
    const timer = window.setInterval(() => {
      const next = Math.min((performance.now() - start) / DURATION, 1)
      setProgress(next)
      if (next === 1) {
        window.clearInterval(timer)
        onComplete()
      }
    }, 40)
    const onKeyDown = event => {
      if (event.key === 'Escape') onComplete()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearInterval(timer)
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onComplete])

  const currentStage = Math.min(Math.floor(progress * stages.length), stages.length - 1)

  return (
    <Motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to Yash Pokiya’s portfolio"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : -12 }}
      transition={{ duration: reducedMotion ? 0 : 0.3 }}
      className="fixed inset-0 z-[9999] overflow-y-auto bg-[var(--paper)] text-[var(--ink)] font-mono"
    >
      <div className="min-h-dvh flex flex-col px-6 py-6 sm:px-12 sm:py-8">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] pb-4">
          <span className="font-display text-2xl font-black tracking-tight">YP<span className="text-[var(--signal)]">.</span></span>
          <button
            autoFocus
            onClick={onComplete}
            className="flex min-h-11 items-center gap-2 text-[11px] tracking-wider uppercase hover:text-[var(--signal)]"
          >
            Skip intro <ArrowUpRight size={15} />
          </button>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center py-10">
          <div className="w-full max-w-[620px]">
            <div className="mb-7 flex items-center justify-between text-[10px] sm:text-xs uppercase tracking-[0.12em] text-[var(--ink-soft)]">
              <span className="flex items-center gap-2"><span className="size-1.5 bg-[var(--signal)]" />Portfolio / 01</span>
              <span>Surat, India</span>
            </div>
            <div className="relative border-y border-[var(--line)] py-8 sm:py-12">
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-16 bg-[var(--signal)]" />
              <Motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55 }}
              >
                <p className="text-[var(--signal)] text-xs sm:text-sm mb-4 flex items-center gap-1">
                  ~/portfolio<span aria-hidden="true" className="h-4 w-2 bg-[var(--signal)] motion-safe:animate-pulse" />
                </p>
                <h1 className="font-display text-[clamp(2.5rem,8vw,4.5rem)] font-black leading-none tracking-tight">{personalInfo.name}<span className="text-[var(--signal)]">.</span></h1>
                <p className="mt-5 text-xs sm:text-sm text-[var(--ink-soft)]">{personalInfo.title} <span className="mx-1 text-[var(--line)]">/</span> MERN</p>
              </Motion.div>
              <span aria-hidden="true" className="absolute -bottom-px right-0 h-px w-16 bg-[var(--signal)]" />
            </div>

            <div className="mt-7 flex justify-between items-end gap-4">
              <div>
                <p className="text-[10px] tracking-widest uppercase text-[var(--ink-soft)] mb-1">Initializing</p>
                <p aria-hidden="true" className="text-sm">Preparing your visit<span className="text-[var(--signal)]">...</span></p>
              </div>
              <span aria-hidden="true" className="text-3xl sm:text-4xl font-light text-[var(--signal)] tabular-nums">{String(Math.floor(progress * 100)).padStart(2, '0')}<span className="text-xs ml-1">%</span></span>
            </div>
            <div role="progressbar" aria-label="Introduction progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(progress * 100)} className="h-[3px] bg-[var(--line)] mt-4 overflow-hidden">
              <div className="h-full w-full bg-[var(--signal)] origin-left" style={{ transform: `scaleX(${progress})` }} />
            </div>
            <ol aria-hidden="true" className="grid grid-cols-4 gap-2 mt-5">
              {stages.map((stage, index) => (
                <li key={stage} className={`flex flex-col sm:flex-row items-start sm:items-center gap-1.5 text-[10px] sm:text-[11px] transition-colors ${index <= currentStage ? 'text-[var(--signal)]' : 'text-[var(--ink-soft)]'}`}>
                  <span className="inline-flex size-4 items-center">{index < currentStage ? <Check size={13} /> : String(index + 1).padStart(2, '0')}</span>{stage}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5 text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
          <span>Interfaces. APIs. Databases.</span>
          <span>Esc to skip</span>
        </div>
      </div>
    </Motion.div>
  )
}

export default IntroLoader
