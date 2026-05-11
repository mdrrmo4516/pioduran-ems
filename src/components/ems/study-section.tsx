'use client'

import React, { useState, useCallback } from 'react'
import { useAppStore } from '@/store/app-store'
import { acronyms } from '@/data/acronyms'
import { definitions } from '@/data/definitions'
import { drugs } from '@/data/drugs'
import {
  Search, Copy, BookOpen, Heart, AlertTriangle, CheckCircle2,
  Bookmark, BookmarkCheck, ChevronDown, ChevronUp, Filter,
  Shuffle, X, ArrowRight, Pill, ShieldAlert, Beaker
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/hooks/use-toast'

// ==================== ACRONYMS ====================
export function AcronymsPanel() {
  const { toast } = useToast()
  const [search, setSearch] = useState('')
  const [activeLetter, setActiveLetter] = useState<string>('')
  const [quizMode, setQuizMode] = useState(false)
  const [quizCurrent, setQuizCurrent] = useState(0)
  const [quizAnswer, setQuizAnswer] = useState('')
  const [quizRevealed, setQuizRevealed] = useState(false)
  const [quizScore, setQuizScore] = useState(0)
  const [quizTotal, setQuizTotal] = useState(0)
  const [quizQuestions, setQuizQuestions] = useState<typeof acronyms>([])

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

  const filtered = acronyms
    .filter((a) => {
      if (search) {
        const s = search.toLowerCase()
        if (!a.acronym.toLowerCase().includes(s) && !a.fullTerm.toLowerCase().includes(s) && !a.definition.toLowerCase().includes(s)) return false
      }
      if (activeLetter && !a.acronym.toUpperCase().startsWith(activeLetter)) return false
      return true
    })
    .sort((a, b) => a.acronym.localeCompare(b.acronym))

  const copyToClipboard = useCallback(
    (text: string) => {
      navigator.clipboard.writeText(text)
      toast({ title: 'Copied!', description: `"${text}" copied to clipboard` })
    },
    [toast]
  )

  const startQuiz = useCallback(() => {
    const shuffled = [...acronyms].sort(() => Math.random() - 0.5).slice(0, 10)
    setQuizQuestions(shuffled)
    setQuizCurrent(0)
    setQuizScore(0)
    setQuizTotal(0)
    setQuizAnswer('')
    setQuizRevealed(false)
    setQuizMode(true)
  }, [])

  const checkQuizAnswer = useCallback(() => {
    setQuizRevealed(true)
    setQuizTotal((t) => t + 1)
    const current = quizQuestions[quizCurrent]
    const correct = current.fullTerm.toLowerCase().includes(quizAnswer.toLowerCase().trim())
    if (correct) setQuizScore((s) => s + 1)
  }, [quizCurrent, quizQuestions, quizAnswer])

  const nextQuizQuestion = useCallback(() => {
    if (quizCurrent < quizQuestions.length - 1) {
      setQuizCurrent((c) => c + 1)
      setQuizAnswer('')
      setQuizRevealed(false)
    } else {
      setQuizMode(false)
      toast({
        title: 'Quiz Complete!',
        description: `Score: ${quizScore}/${quizTotal}`,
      })
    }
  }, [quizCurrent, quizQuestions.length, quizScore, quizTotal, toast])

  if (quizMode && quizQuestions.length > 0) {
    const current = quizQuestions[quizCurrent]
    const isCorrect = current.fullTerm.toLowerCase().includes(quizAnswer.toLowerCase().trim())

    return (
      <div className="content-transition space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg">Quiz Mode</h3>
          <Button variant="ghost" size="sm" onClick={() => setQuizMode(false)}>
            <X className="w-4 h-4 mr-1" /> Exit Quiz
          </Button>
        </div>
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              Question {quizCurrent + 1} of {quizQuestions.length}
            </p>
            <div className="text-4xl font-bold text-primary mb-4">{current.acronym}</div>
            <p className="text-sm text-muted-foreground mb-4">What does this stand for?</p>
            <Input
              value={quizAnswer}
              onChange={(e) => setQuizAnswer(e.target.value)}
              placeholder="Type the full term..."
              className="text-center mb-4"
              disabled={quizRevealed}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  if (!quizRevealed) checkQuizAnswer()
                  else nextQuizQuestion()
                }
              }}
            />
            {!quizRevealed ? (
              <Button onClick={checkQuizAnswer} disabled={!quizAnswer.trim()}>
                Check Answer
              </Button>
            ) : (
              <div className="space-y-3 content-transition">
                <div className={cn('p-3 rounded-lg', isCorrect ? 'bg-green-50 dark:bg-green-950' : 'bg-red-50 dark:bg-red-950')}>
                  <p className={cn('font-semibold', isCorrect ? 'text-green-600' : 'text-red-600')}>
                    {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                  </p>
                  <p className="text-sm mt-1">
                    <strong>{current.acronym}</strong> = {current.fullTerm}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{current.definition}</p>
                </div>
                <Button onClick={nextQuizQuestion}>
                  {quizCurrent < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            )}
            <div className="mt-4 text-sm text-muted-foreground">
              Score: {quizScore}/{quizTotal}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="content-transition space-y-4">
      {/* Search & Quiz */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search acronyms..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button onClick={startQuiz} variant="outline" className="gap-2">
          <Shuffle className="w-4 h-4" /> Quiz Me
        </Button>
      </div>

      {/* Alphabet quick-jump */}
      <div className="flex flex-wrap gap-1">
        {alphabet.map((letter) => (
          <button
            key={letter}
            className={cn(
              'alpha-tab text-xs',
              activeLetter === letter && 'active'
            )}
            onClick={() => setActiveLetter(activeLetter === letter ? '' : letter)}
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {acronyms.length} acronyms
      </p>

      {/* Acronym list */}
      <div className="space-y-2 max-h-[calc(100vh-350px)] overflow-y-auto custom-scrollbar pr-1">
        {filtered.map((item) => (
          <div
            key={item.acronym}
            className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border hover:border-primary/30 transition-colors"
          >
            <div className="flex-shrink-0 w-16 md:w-20">
              <span className="font-bold text-primary text-sm md:text-base">{item.acronym}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-foreground">{item.fullTerm}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.definition}</p>
            </div>
            <div className="flex items-center gap-1 flex-shrink-0">
              <Badge variant="outline" className="text-[10px]">
                {item.category}
              </Badge>
              <button
                onClick={() => copyToClipboard(`${item.acronym}: ${item.fullTerm}`)}
                className="p-1.5 rounded hover:bg-muted transition-colors"
                title="Copy"
              >
                <Copy className="w-3.5 h-3.5 text-muted-foreground" />
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No acronyms found</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ==================== DEFINITIONS ====================
export function DefinitionsPanel() {
  const { progress, toggleBookmark } = useAppStore()
  const { toast } = useToast()
  const [search, setSearch] = useState('')
  const [activeLetter, setActiveLetter] = useState<string>('')
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')
  const categories = ['all', 'legal', 'clinical', 'operations', 'assessment', 'general']

  const filtered = definitions
    .filter((d) => {
      if (search) {
        const s = search.toLowerCase()
        if (!d.term.toLowerCase().includes(s) && !d.definition.toLowerCase().includes(s)) return false
      }
      if (activeLetter && !d.term.toUpperCase().startsWith(activeLetter)) return false
      if (activeCategory !== 'all' && d.category !== activeCategory) return false
      return true
    })
    .sort((a, b) => a.term.localeCompare(b.term))

  return (
    <div className="content-transition space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search terms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all',
              activeCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            )}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Alphabet quick-jump */}
      <div className="flex flex-wrap gap-1">
        {alphabet.map((letter) => (
          <button
            key={letter}
            className={cn('alpha-tab text-xs', activeLetter === letter && 'active')}
            onClick={() => setActiveLetter(activeLetter === letter ? '' : letter)}
          >
            {letter}
          </button>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {definitions.length} terms
      </p>

      {/* Terms list */}
      <div className="space-y-3 max-h-[calc(100vh-400px)] overflow-y-auto custom-scrollbar pr-1">
        {filtered.map((item) => {
          const isBookmarked = progress.bookmarks.includes(item.term)
          return (
            <Card key={item.term} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-sm text-foreground">{item.term}</h4>
                      <Badge variant="outline" className="text-[10px] capitalize">
                        {item.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-foreground/80">{item.definition}</p>
                    <p className="text-xs text-muted-foreground mt-2 italic">
                      <strong>Example:</strong> {item.example}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      toggleBookmark(item.term)
                      toast({
                        title: isBookmarked ? 'Bookmark Removed' : 'Bookmarked!',
                        description: item.term,
                      })
                    }}
                    className="p-1.5 rounded hover:bg-muted transition-colors flex-shrink-0"
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="w-4 h-4 text-ems-teal" />
                    ) : (
                      <Bookmark className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </CardContent>
            </Card>
          )
        })}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No terms found</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ==================== DRUG REFERENCE ====================
export function DrugReferencePanel() {
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filterScope, setFilterScope] = useState<string>('all')
  const [filterRoute, setFilterRoute] = useState<string>('all')

  const routes = ['all', ...Array.from(new Set(drugs.map((d) => d.route)))]

  const filtered = drugs
    .filter((d) => {
      if (search) {
        const s = search.toLowerCase()
        if (!d.genericName.toLowerCase().includes(s) && !d.brandNames.some((b) => b.toLowerCase().includes(s)) && !d.drugClass.toLowerCase().includes(s)) return false
      }
      if (filterScope !== 'all' && d.scope !== filterScope && d.scope !== 'Both') return false
      if (filterRoute !== 'all' && d.route !== filterRoute) return false
      return true
    })

  return (
    <div className="content-transition space-y-4">
      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-3 rounded-lg bg-ems-red/10 border border-ems-red/20">
        <AlertTriangle className="w-5 h-5 text-ems-red flex-shrink-0 mt-0.5" />
        <p className="text-sm text-foreground/80">
          <strong>Disclaimer:</strong> For educational purposes only. Always follow your medical director&apos;s protocols.
          Content is specific to the Philippine EMS context and BLS scope of practice.
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search drugs by name or class..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Scope:</span>
          {['all', 'BLS', 'ALS'].map((scope) => (
            <button
              key={scope}
              className={cn(
                'px-2.5 py-1 rounded-full text-xs font-medium transition-all',
                filterScope === scope
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
              onClick={() => setFilterScope(scope)}
            >
              {scope === 'all' ? 'All' : scope}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Route:</span>
          <select
            value={filterRoute}
            onChange={(e) => setFilterRoute(e.target.value)}
            className="text-xs rounded-md border border-input bg-background px-2 py-1"
          >
            {routes.map((r) => (
              <option key={r} value={r}>
                {r === 'all' ? 'All Routes' : r}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {drugs.length} drugs
      </p>

      {/* Drug cards */}
      <div className="space-y-3 max-h-[calc(100vh-450px)] overflow-y-auto custom-scrollbar pr-1">
        {filtered.map((drug) => {
          const isExpanded = expandedId === drug.id
          const scopeColor = drug.scope === 'BLS' ? 'text-ems-teal' : drug.scope === 'ALS' ? 'text-ems-red' : 'text-primary'

          return (
            <Card key={drug.id} className="hover:shadow-sm transition-shadow">
              <CardContent className="p-4">
                <button
                  className="w-full text-left"
                  onClick={() => setExpandedId(isExpanded ? null : drug.id)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Pill className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{drug.genericName}</h4>
                        <p className="text-xs text-muted-foreground">
                          {drug.brandNames.join(', ')} • {drug.drugClass}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <Badge variant="outline" className={cn('text-[10px]', scopeColor)}>
                        {drug.scope}
                      </Badge>
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </div>
                </button>

                {isExpanded && (
                  <div className="mt-4 pt-4 border-t border-border content-transition space-y-3">
                    <InfoRow icon={<ShieldAlert className="w-4 h-4 text-ems-red" />} label="Indications" items={drug.indications} />
                    <InfoRow icon={<AlertTriangle className="w-4 h-4 text-amber-500" />} label="Contraindications" items={drug.contraindications} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs font-semibold text-foreground mb-1">Adult Dose</p>
                        <p className="text-sm text-foreground/70">{drug.adultDose}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-muted/50">
                        <p className="text-xs font-semibold text-foreground mb-1">Pediatric Dose</p>
                        <p className="text-sm text-foreground/70">{drug.pediatricDose}</p>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs font-semibold text-foreground mb-1">Route</p>
                      <p className="text-sm text-foreground/70">{drug.route}</p>
                    </div>
                    <InfoRow icon={<Beaker className="w-4 h-4 text-purple-500" />} label="Side Effects" items={drug.sideEffects} />
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <p className="text-xs font-semibold text-primary mb-1">Special Notes (PH Context)</p>
                      <p className="text-sm text-foreground/70">{drug.specialNotes}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
        {filtered.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Pill className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p>No drugs found</p>
          </div>
        )}
      </div>
    </div>
  )
}

function InfoRow({ icon, label, items }: { icon: React.ReactNode; label: string; items: string[] }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-1.5">
        {icon}
        <span className="text-xs font-semibold text-foreground">{label}</span>
      </div>
      <ul className="space-y-1 ml-6">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-foreground/70 flex items-start gap-2">
            <span className="w-1 h-1 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ==================== STUDY SECTION (TABS) ====================
export function StudySection() {
  const { activeSubSection, setActiveSubSection } = useAppStore()

  const defaultTab = activeSubSection || 'acronyms'

  return (
    <Tabs
      defaultValue={defaultTab}
      value={activeSubSection || undefined}
      onValueChange={(v) => setActiveSubSection(v)}
      className="content-transition"
    >
      <TabsList className="w-full justify-start mb-4">
        <TabsTrigger value="acronyms" className="text-xs sm:text-sm">Acronyms</TabsTrigger>
        <TabsTrigger value="definitions" className="text-xs sm:text-sm">Definitions</TabsTrigger>
        <TabsTrigger value="drugs" className="text-xs sm:text-sm">Drug Reference</TabsTrigger>
      </TabsList>
      <TabsContent value="acronyms">
        <AcronymsPanel />
      </TabsContent>
      <TabsContent value="definitions">
        <DefinitionsPanel />
      </TabsContent>
      <TabsContent value="drugs">
        <DrugReferencePanel />
      </TabsContent>
    </Tabs>
  )
}
