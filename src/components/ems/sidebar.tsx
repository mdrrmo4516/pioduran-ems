'use client'

import React from 'react'
import { useAppStore, type Section, getLevelFromXp, getXpForNextLevel, BADGE_DEFINITIONS } from '@/store/app-store'
import {
  BookOpen, BookText, Heart, ClipboardCheck, Settings,
  ChevronDown, ChevronRight, Shield, X, Zap, Flame,
  CheckCircle2
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Progress } from '@/components/ui/progress'

interface NavItem {
  id: Section
  icon: React.ReactNode
  label: string
  emoji: string
  subItems: { id: string; label: string }[]
}

const navItems: NavItem[] = [
  {
    id: 'roadmap',
    icon: <BookOpen className="w-5 h-5" />,
    label: 'Learning Roadmap',
    emoji: '📚',
    subItems: [
      { id: 'osh', label: 'OSH & Health' },
      { id: 'life-on-the-line', label: 'Life on the Line' },
      { id: 'first-aider', label: 'First Aider' },
      { id: 'rules-law', label: 'Rules & Law' },
      { id: 'action-plan', label: 'Action Plan' },
      { id: 'amats', label: 'AMATS' },
      { id: 'assessment-procedure', label: 'Assessment & Procedure' },
      { id: 'chain-of-survival', label: 'Chain of Survival' },
    ],
  },
  {
    id: 'study',
    icon: <BookText className="w-5 h-5" />,
    label: 'Study & Review',
    emoji: '📖',
    subItems: [
      { id: 'acronyms', label: 'Acronyms' },
      { id: 'definitions', label: 'Definition of Terms' },
      { id: 'drugs', label: 'Drug Reference' },
    ],
  },
  {
    id: 'visual',
    icon: <Heart className="w-5 h-5" />,
    label: 'Visualization',
    emoji: '🫀',
    subItems: [
      { id: 'diagrams', label: 'Interactive SVG Diagrams' },
      { id: 'infographics', label: 'Infographic Gallery' },
    ],
  },
  {
    id: 'assessment',
    icon: <ClipboardCheck className="w-5 h-5" />,
    label: 'Practice Assessment',
    emoji: '📝',
    subItems: [
      { id: 'quiz', label: 'Pre-Self Exam' },
      { id: 'simulation', label: 'Simulation' },
      { id: 'pre-assessment', label: 'Pre-Assessment (Group)' },
    ],
  },
  {
    id: 'settings',
    icon: <Settings className="w-5 h-5" />,
    label: 'Settings',
    emoji: '⚙️',
    subItems: [],
  },
]

export function Sidebar() {
  const { activeSection, activeSubSection, sidebarOpen, setActiveSection, setActiveSubSection, setSidebarOpen, progress } =
    useAppStore()
  const [expandedItems, setExpandedItems] = React.useState<Set<Section>>(new Set(['roadmap']))

  const toggleExpanded = (id: Section) => {
    setExpandedItems((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleSectionClick = (item: NavItem) => {
    if (item.subItems.length > 0) {
      toggleExpanded(item.id)
      if (activeSection !== item.id) {
        setActiveSection(item.id)
        setActiveSubSection(item.subItems[0].id)
      }
    } else {
      setActiveSection(item.id)
      setActiveSubSection('')
    }
    if (window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }

  const handleSubClick = (section: Section, subId: string) => {
    setActiveSection(section)
    setActiveSubSection(subId)
    if (window.innerWidth < 768) {
      setSidebarOpen(false)
    }
  }

  const xpInfo = getXpForNextLevel(progress.xp)
  const badgeCount = progress.badges.length
  const totalBadges = BADGE_DEFINITIONS.length

  // Count progress per section
  const roadmapProgress = Math.round((progress.readTopics.length / 8) * 100)

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-[260px] flex flex-col sidebar-transition',
          'bg-sidebar text-sidebar-foreground',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
          'md:translate-x-0 md:z-30'
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-sidebar-border">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-ems-teal to-ems-teal/70 flex items-center justify-center flex-shrink-0 shadow-lg shadow-ems-teal/20">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-base font-bold text-white truncate">EMS NCII</h2>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-ems-teal/20 text-ems-teal">
              TESDA Standard
            </span>
          </div>
          <button
            className="md:hidden p-1 rounded hover:bg-sidebar-accent"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* XP Summary Bar */}
        <div className="px-4 py-2.5 border-b border-sidebar-border/50 bg-sidebar-accent/30">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-[11px] font-bold text-amber-300">Level {getLevelFromXp(progress.xp)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className={cn('w-3.5 h-3.5', progress.streak > 0 ? 'text-orange-400' : 'text-sidebar-foreground/30')} />
              <span className={cn('text-[11px] font-bold', progress.streak > 0 ? 'text-orange-300' : 'text-sidebar-foreground/30')}>
                {progress.streak}d
              </span>
            </div>
            <span className="text-[10px] text-sidebar-foreground/50">
              {progress.xp} XP
            </span>
          </div>
          <div className="w-full h-1 rounded-full bg-sidebar-border/50 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-700"
              style={{ width: `${xpInfo.progress * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between mt-1">
            <span className="text-[9px] text-sidebar-foreground/40">{xpInfo.current}/{xpInfo.needed} to next</span>
            <span className="text-[9px] text-sidebar-foreground/40">{badgeCount}/{totalBadges} badges</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar py-2 px-3">
          <ul className="space-y-0.5" role="list">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              const isExpanded = expandedItems.has(item.id)

              // Section progress
              let sectionPct = 0
              if (item.id === 'roadmap') sectionPct = roadmapProgress
              else if (item.id === 'assessment') sectionPct = Math.round((progress.quizScores.length > 0 ? 33 : 0) + (progress.completedSimulations.length > 0 ? 33 : 0) + (Object.keys(progress.completedChecklists).length > 0 ? 34 : 0))

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleSectionClick(item)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-sidebar-accent text-white'
                        : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white'
                    )}
                    aria-expanded={isExpanded}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span className={cn(isActive && 'text-ems-teal')}>{item.icon}</span>
                    <span className="flex-1 text-left">{item.label}</span>
                    {sectionPct > 0 && (
                      <span className={cn(
                        'text-[9px] font-bold px-1.5 py-0.5 rounded-full',
                        sectionPct === 100
                          ? 'bg-ems-teal/30 text-ems-teal'
                          : 'bg-sidebar-accent text-sidebar-foreground/50'
                      )}>
                        {sectionPct}%
                      </span>
                    )}
                    {item.subItems.length > 0 && (
                      <span className="text-sidebar-foreground/40">
                        {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                      </span>
                    )}
                  </button>

                  {/* Sub-items */}
                  {item.subItems.length > 0 && isExpanded && (
                    <ul className="mt-0.5 ml-5 space-y-0.5" role="list">
                      {item.subItems.map((sub) => {
                        const isSubActive = activeSection === item.id && activeSubSection === sub.id
                        const isCompleted = item.id === 'roadmap' && progress.readTopics.includes(sub.id)

                        return (
                          <li key={sub.id}>
                            <button
                              onClick={() => handleSubClick(item.id, sub.id)}
                              className={cn(
                                'w-full text-left px-3 py-1.5 rounded-md text-[12px] transition-all duration-150 flex items-center gap-2',
                                isSubActive
                                  ? 'bg-ems-teal/20 text-ems-teal font-semibold'
                                  : 'text-sidebar-foreground/50 hover:bg-sidebar-accent/50 hover:text-white'
                              )}
                            >
                              {isCompleted && (
                                <CheckCircle2 className="w-3 h-3 text-ems-teal flex-shrink-0" />
                              )}
                              {!isCompleted && item.id === 'roadmap' && (
                                <div className="w-3 h-3 rounded-full border border-sidebar-foreground/20 flex-shrink-0" />
                              )}
                              <span className="truncate">{sub.label}</span>
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t border-sidebar-border text-center">
          <p className="text-[10px] text-sidebar-foreground/40">EMS NCII TESDA | Philippines</p>
        </div>
      </aside>
    </>
  )
}
