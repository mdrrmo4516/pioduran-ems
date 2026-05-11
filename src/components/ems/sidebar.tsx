'use client'

import React from 'react'
import { useAppStore, type Section } from '@/store/app-store'
import {
  BookOpen,
  BookText,
  Heart,
  ClipboardCheck,
  Settings,
  ChevronDown,
  ChevronRight,
  Shield,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  id: Section
  icon: React.ReactNode
  label: string
  subItems: { id: string; label: string }[]
}

const navItems: NavItem[] = [
  {
    id: 'roadmap',
    icon: <BookOpen className="w-5 h-5" />,
    label: 'Learning Roadmap',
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
    subItems: [
      { id: 'diagrams', label: 'Interactive SVG Diagrams' },
      { id: 'infographics', label: 'Infographic Gallery' },
    ],
  },
  {
    id: 'assessment',
    icon: <ClipboardCheck className="w-5 h-5" />,
    label: 'Practice Assessment',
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
    subItems: [],
  },
]

export function Sidebar() {
  const { activeSection, activeSubSection, sidebarOpen, setActiveSection, setActiveSubSection, setSidebarOpen } =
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
    // Close sidebar on mobile after click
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
      >
        {/* Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-sidebar-border">
          <div className="w-10 h-10 rounded-lg bg-ems-teal flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-white truncate">EMS NCII</h2>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-ems-teal/20 text-ems-teal">
              TESDA Standard
            </span>
          </div>
          <button
            className="md:hidden p-1 rounded hover:bg-sidebar-accent"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar py-3 px-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              const isExpanded = expandedItems.has(item.id)
              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleSectionClick(item)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150',
                      isActive
                        ? 'bg-sidebar-accent text-white'
                        : 'text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-white'
                    )}
                  >
                    <span className={cn(isActive && 'text-ems-teal')}>{item.icon}</span>
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.subItems.length > 0 && (
                      <span className="text-sidebar-foreground/50">
                        {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                      </span>
                    )}
                  </button>

                  {/* Sub-items */}
                  {item.subItems.length > 0 && isExpanded && (
                    <ul className="mt-1 ml-5 space-y-0.5">
                      {item.subItems.map((sub) => {
                        const isSubActive = activeSection === item.id && activeSubSection === sub.id
                        return (
                          <li key={sub.id}>
                            <button
                              onClick={() => handleSubClick(item.id, sub.id)}
                              className={cn(
                                'w-full text-left px-3 py-2 rounded-md text-[13px] transition-all duration-150',
                                isSubActive
                                  ? 'bg-ems-teal/20 text-ems-teal font-semibold'
                                  : 'text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-white'
                              )}
                            >
                              {sub.label}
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
        <div className="px-5 py-3 border-t border-sidebar-border text-[11px] text-sidebar-foreground/50 text-center">
          EMS NCII TESDA | Philippines
        </div>
      </aside>
    </>
  )
}
