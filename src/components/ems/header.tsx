'use client'

import React from 'react'
import { useAppStore, type Section } from '@/store/app-store'
import { Menu, Shield } from 'lucide-react'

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
  const { activeSection, activeSubSection, toggleSidebar } = useAppStore()

  const title = activeSubSection
    ? subTitles[activeSubSection] || sectionTitles[activeSection]
    : sectionTitles[activeSection]

  return (
    <header className="sticky top-0 z-20 flex items-center gap-3 px-4 md:px-6 h-14 bg-card border-b border-border shadow-sm no-print">
      <button
        onClick={toggleSidebar}
        className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>

      <div className="flex items-center gap-2 md:hidden">
        <div className="w-7 h-7 rounded-md bg-ems-teal flex items-center justify-center">
          <Shield className="w-4 h-4 text-white" />
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h1 className="text-base font-semibold text-foreground truncate">{title}</h1>
      </div>

      <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
        <span className="px-2 py-1 rounded bg-primary/10 text-primary font-medium">EMS NCII</span>
        <span>TESDA Philippines</span>
      </div>
    </header>
  )
}
