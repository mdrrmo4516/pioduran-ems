'use client'

import React, { useState, useEffect, useRef } from 'react'
import { useAppStore } from '@/store/app-store'
import { roadmapTopics } from '@/data/roadmap'
import { CheckCircle2, ChevronDown, ChevronUp, Clock, BookOpen, Sparkles, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { ModuleQuiz, DiagnosticAssessment } from '@/components/ems/shared-components'

// Estimated read time per topic (in minutes)
const READ_TIMES: Record<string, number> = {
  osh: 8, 'life-on-the-line': 7, 'first-aider': 8, 'rules-law': 7,
  'action-plan': 7, amats: 6, 'assessment-procedure': 8, 'chain-of-survival': 10,
}

// Animated progress counter
function AnimatedCounter({ target, duration = 1000 }: { target: number; duration?: number }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (current === target) return
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      setCurrent((prev) => {
        const next = prev + step
        if (next >= target) {
          clearInterval(timer)
          return target
        }
        return next
      })
    }, 16)
    return () => clearInterval(timer)
  }, [target, duration])

  return <span>{Math.round(current)}</span>
}

// Time tracker hook
function useTimeTracker(topicId: string, isActive: boolean) {
  const { updateTimeSpent } = useAppStore()
  const startTimeRef = useRef<number>(0)
  const accumulatedRef = useRef<number>(0)

  useEffect(() => {
    if (isActive) {
      startTimeRef.current = Date.now()
    } else if (startTimeRef.current) {
      const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000)
      if (elapsed > 0) {
        updateTimeSpent(topicId, elapsed)
      }
      startTimeRef.current = 0
    }
  }, [isActive, topicId, updateTimeSpent])

  // Track time on unmount
  useEffect(() => {
    return () => {
      if (startTimeRef.current) {
        const elapsed = Math.round((Date.now() - startTimeRef.current) / 1000)
        if (elapsed > 0) {
          updateTimeSpent(topicId, elapsed)
        }
      }
    }
  }, [topicId, updateTimeSpent])
}

export function RoadmapSection() {
  const { progress, markTopicRead, activeSubSection } = useAppStore()
  const [expandedId, setExpandedId] = useState<string | null>(activeSubSection || null)

  const totalTopics = roadmapTopics.length
  const completedCount = progress.readTopics.length
  const progressPercent = Math.round((completedCount / totalTopics) * 100)

  // Suggested path ordering
  const displayTopics = progress.suggestedPath.length > 0
    ? [
        ...progress.suggestedPath
          .map(id => roadmapTopics.find(t => t.id === id))
          .filter(Boolean) as typeof roadmapTopics,
        ...roadmapTopics.filter(t => !progress.suggestedPath.includes(t.id))
      ]
    : roadmapTopics

  return (
    <div className="content-transition space-y-6">
      {/* Progress Overview - Enhanced */}
      <Card className="border-l-4 border-l-ems-teal overflow-hidden">
        <CardContent className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-lg font-bold text-foreground">Your Learning Progress</h2>
              <p className="text-sm text-muted-foreground">
                <AnimatedCounter target={completedCount} /> of {totalTopics} topics completed
              </p>
            </div>
            <div className="flex items-center gap-2">
              {progressPercent === 100 ? (
                <Badge className="bg-green-500 hover:bg-green-600 text-xs">🏆 Complete!</Badge>
              ) : (
                <div className="text-right">
                  <Badge variant="outline" className="text-ems-teal border-ems-teal text-sm">
                    <AnimatedCounter target={progressPercent} />%
                  </Badge>
                </div>
              )}
            </div>
          </div>
          <Progress value={progressPercent} className="h-3 [&>div]:bg-gradient-to-r [&>div]:from-ems-teal [&>div]:to-ems-teal/70 [&>div]:transition-all [&>div]:duration-700" />

          {/* Progress milestones */}
          <div className="flex justify-between mt-2">
            {[0, 25, 50, 75, 100].map((milestone) => (
              <div key={milestone} className="flex flex-col items-center">
                <div className={cn(
                  'w-2 h-2 rounded-full transition-colors',
                  progressPercent >= milestone ? 'bg-ems-teal' : 'bg-muted-foreground/20'
                )} />
                <span className="text-[9px] text-muted-foreground mt-0.5">{milestone}%</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Diagnostic Assessment */}
      <DiagnosticAssessment />

      {/* Suggested path indicator */}
      {progress.suggestedPath.length > 0 && progress.diagnosticCompleted && (
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary/5 border border-primary/10">
          <Star className="w-4 h-4 text-primary" />
          <p className="text-xs text-foreground/70">
            <span className="font-semibold text-primary">Personalized path:</span> Topics are ordered based on your diagnostic results — weakest areas first.
          </p>
        </div>
      )}

      {/* Timeline */}
      <div className="relative pl-8 md:pl-10">
        {/* Timeline line - animated gradient */}
        <div
          className="absolute left-[19px] md:left-[23px] top-2 bottom-2 w-0.5"
          style={{
            background: `linear-gradient(to bottom, #2EC4B6 ${progressPercent}%, #DEE2E6 ${progressPercent}%)`,
            transition: 'background 0.7s ease',
          }}
        />

        {/* Topic cards */}
        <div className="space-y-4">
          {displayTopics.map((topic, index) => {
            const isCompleted = progress.readTopics.includes(topic.id)
            const isExpanded = expandedId === topic.id
            const isSuggested = progress.suggestedPath.length > 0 && progress.suggestedPath.indexOf(topic.id) < 3 && !isCompleted

            return (
              <TopicCard
                key={topic.id}
                topic={topic}
                isCompleted={isCompleted}
                isExpanded={isExpanded}
                isSuggested={isSuggested}
                index={index}
                onToggle={() => setExpandedId(isExpanded ? null : topic.id)}
                onMarkRead={() => markTopicRead(topic.id)}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

interface TopicCardProps {
  topic: typeof roadmapTopics[0]
  isCompleted: boolean
  isExpanded: boolean
  isSuggested: boolean
  index: number
  onToggle: () => void
  onMarkRead: () => void
}

function TopicCard({ topic, isCompleted, isExpanded, isSuggested, onToggle, onMarkRead }: TopicCardProps) {
  const { progress } = useAppStore()
  const estimatedTime = READ_TIMES[topic.id] || 6
  const timeSpent = progress.timeSpent[topic.id] || 0
  const minutesSpent = Math.round(timeSpent / 60)
  const hasModuleQuiz = ['osh', 'first-aider', 'chain-of-survival'].includes(topic.id)

  useTimeTracker(topic.id, isExpanded)

  return (
    <div className="relative">
      {/* Timeline dot - enhanced */}
      <div
        className={cn(
          'absolute left-[-28px] md:left-[-30px] top-5 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 z-10 flex items-center justify-center transition-all duration-500',
          isCompleted
            ? 'bg-ems-teal border-ems-teal scale-110'
            : isSuggested
              ? 'bg-card border-ems-red animate-pulse'
              : 'bg-card border-primary'
        )}
      >
        {isCompleted && <CheckCircle2 className="w-3 h-3 md:w-4 md:h-4 text-white" />}
        {!isCompleted && isSuggested && (
          <div className="w-2 h-2 rounded-full bg-ems-red" />
        )}
      </div>

      {/* Card - enhanced */}
      <Card
        className={cn(
          'transition-all duration-300 hover:shadow-lg cursor-pointer group',
          isCompleted && 'border-ems-teal/30 bg-ems-teal/5',
          isExpanded && 'ring-2 ring-primary/20 shadow-md',
          isSuggested && !isCompleted && 'border-ems-red/30'
        )}
        onClick={onToggle}
      >
        <CardContent className="p-4 md:p-5">
          <div className="flex items-start gap-3">
            {/* Topic icon with background */}
            <div className={cn(
              'w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 transition-all',
              isCompleted ? 'bg-ems-teal/10' : 'bg-muted/50',
              isExpanded && 'scale-110'
            )}>
              {topic.icon}
            </div>
            <div className="flex-1 min-w-0">
              {/* Badges row */}
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <Badge className={cn('text-[10px] px-2 py-0.5', topic.badgeClass)}>
                  {topic.badge}
                </Badge>
                <span className="text-xs text-muted-foreground">Step {topic.order}</span>

                {/* Read time */}
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" /> {estimatedTime} min
                </span>

                {/* Time spent */}
                {minutesSpent > 0 && (
                  <span className="flex items-center gap-1 text-xs text-primary">
                    {minutesSpent} min spent
                  </span>
                )}

                {/* Suggested indicator */}
                {isSuggested && !isCompleted && (
                  <Badge className="bg-ems-red/10 text-ems-red text-[9px] border border-ems-red/20 hover:bg-ems-red/10">
                    <Sparkles className="w-2.5 h-2.5 mr-0.5" /> Focus Area
                  </Badge>
                )}

                {isCompleted && (
                  <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                    <CheckCircle2 className="w-3 h-3" /> Done
                  </span>
                )}
              </div>

              <h3 className="font-semibold text-foreground text-sm md:text-base">{topic.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {topic.shortDescription}
              </p>

              {/* Expand toggle - enhanced CTA */}
              <div className="flex items-center gap-2 mt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs text-primary hover:text-primary font-semibold"
                  onClick={(e) => {
                    e.stopPropagation()
                    onToggle()
                  }}
                >
                  {isExpanded ? (
                    <>
                      <ChevronUp className="w-3.5 h-3.5 mr-1" /> Collapse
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

          {/* Expanded content - enhanced */}
          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-border content-transition">
              <div className="prose prose-sm max-w-none">
                {topic.content.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="text-sm text-foreground/80 mb-3 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Key Points - enhanced */}
              {topic.keyPoints.length > 0 && (
                <div className="mt-4 bg-gradient-to-r from-muted/50 to-muted/30 rounded-lg p-4 border border-border/50">
                  <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" /> Key Points to Remember
                  </h4>
                  <ul className="space-y-2">
                    {topic.keyPoints.map((point, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-foreground/70">
                        <span className="w-5 h-5 rounded-full bg-ems-teal/10 text-ems-teal text-[10px] flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Chain of Survival special content */}
              {topic.id === 'chain-of-survival' && <ChainOfSurvivalDiagram />}

              {/* Module Quiz */}
              {hasModuleQuiz && (
                <div className="mt-4">
                  <ModuleQuiz topicId={topic.id} topicTitle={topic.title} />
                </div>
              )}

              {/* Mark as Read - enhanced CTA */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">+25 XP on completion</span>
                <Button
                  variant={isCompleted ? 'outline' : 'default'}
                  size="sm"
                  className={cn(
                    isCompleted
                      ? 'border-green-500 text-green-600'
                      : 'bg-ems-teal hover:bg-ems-teal/90 shadow-sm shadow-ems-teal/20'
                  )}
                  onClick={(e) => {
                    e.stopPropagation()
                    onMarkRead()
                  }}
                >
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Completed
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-1" /> Mark as Complete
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
