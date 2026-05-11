'use client'

import React, { useState } from 'react'
import { useAppStore } from '@/store/app-store'
import { roadmapTopics } from '@/data/roadmap'
import { CheckCircle2, ChevronDown, ChevronUp, Clock, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

export function RoadmapSection() {
  const { progress, markTopicRead, activeSubSection } = useAppStore()
  const [expandedId, setExpandedId] = useState<string | null>(activeSubSection || null)

  const totalTopics = roadmapTopics.length
  const completedCount = progress.readTopics.length
  const progressPercent = Math.round((completedCount / totalTopics) * 100)

  return (
    <div className="content-transition space-y-6">
      {/* Progress Overview */}
      <Card className="border-l-4 border-l-ems-teal">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold text-foreground">Your Learning Progress</h2>
              <p className="text-sm text-muted-foreground">
                {completedCount} of {totalTopics} topics completed
              </p>
            </div>
            <div className="flex items-center gap-2">
              {progressPercent === 100 ? (
                <Badge className="bg-green-500 hover:bg-green-600">Complete!</Badge>
              ) : (
                <Badge variant="outline" className="text-ems-teal border-ems-teal">
                  {progressPercent}%
                </Badge>
              )}
            </div>
          </div>
          <Progress value={progressPercent} className="h-2.5" />
        </CardContent>
      </Card>

      {/* Timeline */}
      <div className="relative pl-8 md:pl-10">
        {/* Timeline line */}
        <div className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-ems-teal via-primary to-ems-red" />

        {/* Topic cards */}
        <div className="space-y-4">
          {roadmapTopics.map((topic, index) => {
            const isCompleted = progress.readTopics.includes(topic.id)
            const isExpanded = expandedId === topic.id
            const isLast = index === roadmapTopics.length - 1

            return (
              <div key={topic.id} className="relative">
                {/* Timeline dot */}
                <div
                  className={cn(
                    'absolute left-[-28px] md:left-[-30px] top-5 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 z-10 flex items-center justify-center',
                    isCompleted
                      ? 'bg-ems-teal border-ems-teal'
                      : 'bg-card border-primary'
                  )}
                >
                  {isCompleted && <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-white" />}
                </div>

                {/* Card */}
                <Card
                  className={cn(
                    'transition-all duration-200 hover:shadow-md cursor-pointer',
                    isCompleted && 'border-ems-teal/40',
                    isExpanded && 'ring-2 ring-primary/20'
                  )}
                  onClick={() => setExpandedId(isExpanded ? null : topic.id)}
                >
                  <CardContent className="p-4 md:p-5">
                    <div className="flex items-start gap-3">
                      <div className="text-2xl flex-shrink-0 mt-0.5">{topic.icon}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <Badge className={cn('text-[10px] px-2 py-0.5', topic.badgeClass)}>
                            {topic.badge}
                          </Badge>
                          <span className="text-xs text-muted-foreground">Step {topic.order}</span>
                          {isCompleted && (
                            <span className="flex items-center gap-1 text-xs text-green-600">
                              <CheckCircle2 className="w-3 h-3" /> Read
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-foreground text-sm md:text-base">{topic.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                          {topic.shortDescription}
                        </p>

                        {/* Expand toggle */}
                        <div className="flex items-center gap-2 mt-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs text-primary hover:text-primary"
                            onClick={(e) => {
                              e.stopPropagation()
                              setExpandedId(isExpanded ? null : topic.id)
                            }}
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5 mr-1" /> Show Less
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5 mr-1" /> Read More
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </div>

                    {/* Expanded content */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-border content-transition">
                        <div className="prose prose-sm max-w-none">
                          {topic.content.split('\n\n').map((paragraph, i) => (
                            <p key={i} className="text-sm text-foreground/80 mb-3 leading-relaxed">
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        {/* Key Points */}
                        {topic.keyPoints.length > 0 && (
                          <div className="mt-4 bg-muted/50 rounded-lg p-4">
                            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                              <BookOpen className="w-4 h-4 text-primary" /> Key Points
                            </h4>
                            <ul className="space-y-1.5">
                              {topic.keyPoints.map((point, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-foreground/70">
                                  <span className="w-1.5 h-1.5 rounded-full bg-ems-teal mt-1.5 flex-shrink-0" />
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Chain of Survival special content */}
                        {topic.id === 'chain-of-survival' && <ChainOfSurvivalDiagram />}

                        {/* Mark as Read */}
                        <div className="mt-4 flex justify-end">
                          <Button
                            variant={isCompleted ? 'outline' : 'default'}
                            size="sm"
                            className={cn(
                              isCompleted
                                ? 'border-green-500 text-green-600'
                                : 'bg-ems-teal hover:bg-ems-teal/90'
                            )}
                            onClick={(e) => {
                              e.stopPropagation()
                              markTopicRead(topic.id)
                            }}
                          >
                            {isCompleted ? (
                              <>
                                <CheckCircle2 className="w-4 h-4 mr-1" /> Completed
                              </>
                            ) : (
                              <>
                                <Clock className="w-4 h-4 mr-1" /> Mark as Read
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function ChainOfSurvivalDiagram() {
  const [activeLink, setActiveLink] = useState<number | null>(null)

  const links = [
    { num: 1, title: 'Recognition & Activation', color: '#E63946', desc: 'Early recognition of cardiac arrest and activation of emergency response' },
    { num: 2, title: 'High-Quality CPR', color: '#1E3A5F', desc: 'Immediate high-quality cardiopulmonary resuscitation with minimal interruptions' },
    { num: 3, title: 'Defibrillation', color: '#2EC4B6', desc: 'Rapid defibrillation with AED within minutes of collapse' },
    { num: 4, title: 'Advanced Resuscitation', color: '#845EC2', desc: 'Advanced life support with airway management and medications' },
    { num: 5, title: 'Post-Cardiac Arrest Care', color: '#F4A261', desc: 'Integrated post-cardiac arrest care including targeted temperature management' },
    { num: 6, title: 'Recovery', color: '#0081CF', desc: 'Survivor recovery and rehabilitation (NEW in AHA 2025)' },
  ]

  const aha2020vs2025 = [
    { aspect: 'Number of Links', aha2020: '5 links', aha2025: '6 links' },
    { aspect: 'Recovery Link', aha2020: 'Not included', aha2025: 'Added as 6th link' },
    { aspect: 'CPR Emphasis', aha2020: 'High-quality CPR', aha2025: 'High-quality CPR + dispatcher-assisted CPR' },
    { aspect: 'Technology', aha2020: 'AED use', aha2025: 'AED + smart device alerts' },
    { aspect: 'Post-Arrest', aha2020: 'Hospital care', aha2025: 'Integrated care pathway + rehab' },
    { aspect: 'Recovery Focus', aha2020: 'Not specified', aha2025: 'Structured recovery & follow-up' },
  ]

  return (
    <div className="mt-6 space-y-6">
      {/* Interactive Chain Diagram */}
      <div>
        <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
          <span className="w-5 h-5 rounded bg-ems-red/20 flex items-center justify-center text-ems-red text-xs font-bold">⚡</span>
          Interactive Chain of Survival (AHA 2025)
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {links.map((link) => (
            <button
              key={link.num}
              className={cn(
                'chain-link rounded-xl p-3 text-center border-2 transition-all',
                activeLink === link.num ? 'border-primary shadow-lg' : 'border-transparent'
              )}
              style={{ backgroundColor: link.color + '15' }}
              onClick={() => setActiveLink(activeLink === link.num ? null : link.num)}
            >
              <div
                className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg"
                style={{ backgroundColor: link.color }}
              >
                {link.num}
              </div>
              <p className="text-xs font-semibold" style={{ color: link.color }}>{link.title}</p>
              {link.num < 6 && (
                <span className="text-lg text-muted-foreground block sm:hidden">↓</span>
              )}
            </button>
          ))}
        </div>

        {/* Active link detail */}
        {activeLink !== null && (
          <div className="mt-3 p-3 rounded-lg bg-muted/70 content-transition">
            {(() => {
              const link = links[activeLink - 1]
              return (
                <div>
                  <h5 className="font-semibold text-sm" style={{ color: link.color }}>
                    Link {link.num}: {link.title}
                  </h5>
                  <p className="text-sm text-foreground/70 mt-1">{link.desc}</p>
                </div>
              )
            })()}
          </div>
        )}
      </div>

      {/* Comparison Table */}
      <div>
        <h4 className="font-semibold text-sm mb-3">AHA 2020 vs AHA 2025 Comparison</h4>
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="px-3 py-2 text-left font-semibold">Aspect</th>
                <th className="px-3 py-2 text-left font-semibold text-primary">AHA 2020</th>
                <th className="px-3 py-2 text-left font-semibold text-ems-teal">AHA 2025</th>
              </tr>
            </thead>
            <tbody>
              {aha2020vs2025.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-card' : 'bg-muted/30'}>
                  <td className="px-3 py-2 font-medium">{row.aspect}</td>
                  <td className="px-3 py-2 text-foreground/70">{row.aha2020}</td>
                  <td className="px-3 py-2 text-foreground/70">{row.aha2025}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
