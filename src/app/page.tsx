'use client'

import React from 'react'
import { useAppStore } from '@/store/app-store'
import { Sidebar } from '@/components/ems/sidebar'
import { Header } from '@/components/ems/header'
import { RoadmapSection } from '@/components/ems/roadmap-section'
import { StudySection } from '@/components/ems/study-section'
import { VisualSection } from '@/components/ems/visual-section'
import { AssessmentSection } from '@/components/ems/assessment-section'
import { SettingsSection } from '@/components/ems/settings-section'
import { GlobalSearch, OnboardingWalkthrough } from '@/components/ems/shared-components'

function SectionContent() {
  const { activeSection } = useAppStore()

  switch (activeSection) {
    case 'roadmap':
      return <RoadmapSection />
    case 'study':
      return <StudySection />
    case 'visual':
      return <VisualSection />
    case 'assessment':
      return <AssessmentSection />
    case 'settings':
      return <SettingsSection />
    default:
      return <RoadmapSection />
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <Sidebar />

      {/* Main area */}
      <div className="flex-1 md:ml-[260px] flex flex-col min-h-screen">
        {/* Header */}
        <Header />

        {/* Content */}
        <main className="flex-1 p-4 md:p-6 overflow-y-auto" role="main">
          <div className="max-w-4xl mx-auto">
            <SectionContent />
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto px-4 md:px-6 py-3 border-t border-border bg-card text-center" role="contentinfo">
          <p className="text-xs text-muted-foreground">
            EMS NCII TESDA Reviewer | Philippines | For educational purposes only
          </p>
        </footer>
      </div>

      {/* Global overlay components */}
      <GlobalSearch />
      <OnboardingWalkthrough />
    </div>
  )
}
