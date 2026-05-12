'use client'

import React from 'react'
import { useAppStore, type Section, getLevelFromXp } from '@/store/app-store'
import { Menu, Shield, Search, Zap, Flame, Play, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

const sectionTitles: Record<Section, string> = {
  roadmap: 'Learning Roadmap',
  study: 'Study & Review',
  visual: 'Visualization',
  assessment: 'Practice Assessment',
  settings: 'Settings',
}

const subTitles: Record<string, string> = {
  osh: 'OSH & Health',
  'life-on-the-line': 'Life on the Line',
  'first-aider': 'First Aider',
  'rules-law': 'Rules & Law',
  'action-plan': 'Action Plan',
  amats: 'AMATS',
  'assessment-procedure': 'Assessment & Procedure',
  'chain-of-survival': 'Chain of Survival',
  acronyms: 'Acronyms',
  definitions: 'Definition of Terms',
  drugs: 'Drug Reference',
  diagrams: 'Interactive SVG Diagrams',
  infographics: 'Infographic Gallery',
  quiz: 'Pre-Self Exam',
  simulation: 'Simulation',
  'pre-assessment': 'Pre-Assessment (Group)',
}

export function Header() {
  const {
    activeSection,
    activeSubSection,
    toggleSidebar,
    progress,
    setSearchOpen,
    setActiveSection,
    setActiveSubSection,
    setSidebarOpen,
    setLastViewedTopic,
  } = useAppStore()

  const title = activeSubSection
    ? subTitles[activeSubSection] || sectionTitles[activeSection]
    : sectionTitles[activeSection]

  const lastViewedTopic = progress.lastViewedTopic
  const lastViewedTitle = lastViewedTopic ? subTitles[lastViewedTopic] || lastViewedTopic : ''

  const handleResume = () => {
    if (!lastViewedTopic) return
    setActiveSection('roadmap')
    setActiveSubSection(lastViewedTopic)
    setSidebarOpen(false)
    setLastViewedTopic(lastViewedTopic)
  }

  return (
    <div className="sticky top-0 z-20 no-print" role="banner">
      <header className="flex items-center gap-2 md:gap-3 px-3 md:px-6 h-14 bg-card/95 backdrop-blur-sm border-b border-border shadow-sm">
        {/* Mobile menu toggle */}
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Mobile logo */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="w-7 h-7 rounded-md bg-ems-teal flex items-center justify-center">
            <Shield className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Title & breadcrumbs */}
        <div className="flex-1 min-w-0">
          <h1 className="text-sm md:text-base font-semibold text-foreground truncate">{title}</h1>
          {/* Breadcrumbs - visible on both mobile and desktop */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[11px] text-muted-foreground overflow-hidden">
            <span className="hidden sm:inline">EMS NCII</span>
            <span className="hidden sm:inline">›</span>
            <span className="text-foreground font-medium truncate">{sectionTitles[activeSection]}</span>
            {activeSubSection && subTitles[activeSubSection] && (
              <>
                <span>›</span>
                <span className="truncate">{subTitles[activeSubSection]}</span>
              </>
            )}
          </nav>
        </div>

        {/* Search button */}
        <button
          onClick={() => setSearchOpen(true)}
          className="p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Search (Ctrl+K)"
        >
          <Search className="w-4 h-4 text-muted-foreground" />
        </button>

        {/* Streak */}
        <div className="hidden md:flex items-center gap-1 px-2 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-800/50">
          <Flame className={cn('w-3.5 h-3.5', progress.streak > 0 ? 'text-orange-500' : 'text-muted-foreground')} />
          <span className={cn('text-[11px] font-bold', progress.streak > 0 ? 'text-orange-600 dark:text-orange-400' : 'text-muted-foreground')}>
            {progress.streak}
          </span>
        </div>

        {/* XP / Level */}
        <div className="hidden md:flex items-center gap-1.5">
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">
              Lv.{getLevelFromXp(progress.xp)}
            </span>
          </div>
        </div>

        {/* Desktop badge */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-muted-foreground">
          <span className="px-2 py-1 rounded bg-primary/10 text-primary font-medium">TESDA</span>
        </div>
      </header>

      {/* Continue Learning mini-banner */}
      {lastViewedTopic && lastViewedTitle && (
        <div className="flex items-center gap-2 px-3 md:px-6 py-2 bg-primary/5 dark:bg-primary/10 border-b border-primary/20 animate-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-1.5 flex-1 min-w-0">
            <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Play className="w-3 h-3 text-primary fill-primary" />
            </div>
            <span className="text-xs text-muted-foreground truncate">
              Continue: <span className="font-medium text-foreground">{lastViewedTitle}</span>
            </span>
          </div>
          <button
            onClick={handleResume}
            className="flex items-center gap-1 px-3 py-2 text-xs font-medium rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex-shrink-0"
            aria-label={`Resume ${lastViewedTitle}`}
          >
            Resume
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  )
}
