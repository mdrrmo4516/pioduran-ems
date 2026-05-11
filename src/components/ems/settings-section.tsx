'use client'

import React from 'react'
import { useAppStore, getLevelFromXp, getXpForNextLevel, BADGE_DEFINITIONS } from '@/store/app-store'
import {
  Sun, Moon, Type, Palette, BarChart3, Trash2, Download,
  Info, Shield, Eye, Volume2, AlertTriangle, BookOpen,
  ClipboardCheck, Heart, Zap, Flame, Award, Target, RotateCcw
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Progress } from '@/components/ui/progress'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { useToast } from '@/hooks/use-toast'
import { roadmapTopics } from '@/data/roadmap'
import { BadgeDisplay, XPBar, GoalsTracker } from '@/components/ems/shared-components'

export function SettingsSection() {
  const { settings, updateSettings, progress, resetProgress } = useAppStore()
  const { toast } = useToast()

  const totalTopics = roadmapTopics.length
  const readTopics = progress.readTopics.length
  const totalQuizzes = progress.quizScores.length
  const avgScore = totalQuizzes > 0
    ? Math.round(progress.quizScores.reduce((acc, q) => acc + (q.score / q.total) * 100, 0) / totalQuizzes)
    : 0
  const totalSimulations = progress.completedSimulations.length
  const totalBookmarks = progress.bookmarks.length
  const xpInfo = getXpForNextLevel(progress.xp)

  const accentColors = [
    { id: 'navy' as const, label: 'Navy Blue', color: '#1E3A5F' },
    { id: 'teal' as const, label: 'Medical Teal', color: '#2EC4B6' },
    { id: 'red' as const, label: 'Emergency Red', color: '#E63946' },
  ]

  const fontSizes = [
    { id: 'small' as const, label: 'Small' },
    { id: 'medium' as const, label: 'Medium' },
    { id: 'large' as const, label: 'Large' },
  ]

  const handleExport = () => {
    const data = {
      progress,
      settings,
      exportedAt: new Date().toISOString(),
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ems-ncii-progress-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)
    toast({ title: 'Exported!', description: 'Progress data downloaded as JSON' })
  }

  return (
    <div className="content-transition space-y-6">
      {/* XP & Gamification Summary */}
      <XPBar />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card className="bg-amber-50/50 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-800/30">
          <CardContent className="p-4 text-center">
            <Zap className="w-6 h-6 mx-auto text-amber-500 mb-1" />
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">{progress.xp}</p>
            <p className="text-xs text-muted-foreground">Total XP</p>
            <p className="text-[10px] text-amber-500">Level {getLevelFromXp(progress.xp)}</p>
          </CardContent>
        </Card>
        <Card className="bg-orange-50/50 dark:bg-orange-950/20 border-orange-200/50 dark:border-orange-800/30">
          <CardContent className="p-4 text-center">
            <Flame className="w-6 h-6 mx-auto text-orange-500 mb-1" />
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{progress.streak}</p>
            <p className="text-xs text-muted-foreground">Day Streak</p>
            <p className="text-[10px] text-orange-500">Keep it going!</p>
          </CardContent>
        </Card>
        <Card className="bg-purple-50/50 dark:bg-purple-950/20 border-purple-200/50 dark:border-purple-800/30">
          <CardContent className="p-4 text-center">
            <Award className="w-6 h-6 mx-auto text-purple-500 mb-1" />
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{progress.badges.length}/{BADGE_DEFINITIONS.length}</p>
            <p className="text-xs text-muted-foreground">Badges</p>
            <p className="text-[10px] text-purple-500">{BADGE_DEFINITIONS.length - progress.badges.length} to unlock</p>
          </CardContent>
        </Card>
      </div>

      {/* Badges */}
      <BadgeDisplay />

      {/* Learning Goals */}
      <GoalsTracker />

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Palette className="w-4 h-4" /> Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Theme Toggle */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {settings.theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              <div>
                <p className="text-sm font-medium">Theme</p>
                <p className="text-xs text-muted-foreground">Switch between light and dark mode</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Sun className="w-3.5 h-3.5 text-muted-foreground" />
              <Switch
                checked={settings.theme === 'dark'}
                onCheckedChange={(checked) => updateSettings({ theme: checked ? 'dark' : 'light' })}
              />
              <Moon className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
          </div>

          <Separator />

          {/* Font Size */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Type className="w-4 h-4" />
              <p className="text-sm font-medium">Font Size</p>
            </div>
            <div className="flex gap-2">
              {fontSizes.map((size) => (
                <button
                  key={size.id}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                    settings.fontSize === size.id
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  )}
                  onClick={() => updateSettings({ fontSize: size.id })}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Accent Color */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Palette className="w-4 h-4" />
              <p className="text-sm font-medium">Accent Color</p>
            </div>
            <div className="flex gap-3">
              {accentColors.map((color) => (
                <button
                  key={color.id}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg transition-all',
                    settings.accentColor === color.id
                      ? 'ring-2 ring-offset-2 ring-primary bg-muted'
                      : 'bg-muted/50 hover:bg-muted'
                  )}
                  onClick={() => updateSettings({ accentColor: color.id })}
                >
                  <div
                    className="w-5 h-5 rounded-full border border-border"
                    style={{ backgroundColor: color.color }}
                  />
                  <span className="text-xs font-medium">{color.label}</span>
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress & Data */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <BarChart3 className="w-4 h-4" /> Progress & Data
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Summary stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <BookOpen className="w-5 h-5 mx-auto mb-1 text-primary" />
              <p className="text-lg font-bold">{readTopics}/{totalTopics}</p>
              <p className="text-[10px] text-muted-foreground">Topics Read</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <ClipboardCheck className="w-5 h-5 mx-auto mb-1 text-ems-teal" />
              <p className="text-lg font-bold">{totalQuizzes}</p>
              <p className="text-[10px] text-muted-foreground">Quizzes Taken</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <BarChart3 className="w-5 h-5 mx-auto mb-1 text-ems-red" />
              <p className="text-lg font-bold">{avgScore}%</p>
              <p className="text-[10px] text-muted-foreground">Avg Score</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <Heart className="w-5 h-5 mx-auto mb-1 text-purple-500" />
              <p className="text-lg font-bold">{totalSimulations}</p>
              <p className="text-[10px] text-muted-foreground">Simulations</p>
            </div>
            <div className="p-3 rounded-lg bg-muted/50 text-center">
              <BookOpen className="w-5 h-5 mx-auto mb-1 text-amber-500" />
              <p className="text-lg font-bold">{totalBookmarks}</p>
              <p className="text-[10px] text-muted-foreground">Bookmarks</p>
            </div>
          </div>

          <Separator />

          {/* XP Progress */}
          <div>
            <p className="text-sm font-medium mb-2">XP Progress</p>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <Progress value={xpInfo.progress * 100} className="h-2.5 [&>div]:bg-gradient-to-r [&>div]:from-amber-400 [&>div]:to-amber-500" />
              </div>
              <span className="text-xs text-muted-foreground">{xpInfo.current}/{xpInfo.needed} XP</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-1">
              Level {getLevelFromXp(progress.xp)} → Level {getLevelFromXp(progress.xp) + 1}
            </p>
          </div>

          <Separator />

          {/* Recent quiz scores */}
          {progress.quizScores.length > 0 && (
            <div>
              <p className="text-sm font-medium mb-2">Recent Quiz Scores</p>
              <div className="space-y-1 max-h-32 overflow-y-auto custom-scrollbar">
                {progress.quizScores.slice(-5).reverse().map((qs, i) => (
                  <div key={i} className="flex items-center justify-between text-xs p-2 rounded bg-muted/30">
                    <span>{qs.category}</span>
                    <span className={cn('font-semibold', (qs.score / qs.total) >= 0.7 ? 'text-green-500' : 'text-ems-red')}>
                      {qs.score}/{qs.total} ({Math.round((qs.score / qs.total) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <Button variant="outline" size="sm" onClick={handleExport} className="gap-1">
              <Download className="w-4 h-4" /> Export Progress
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm" className="gap-1">
                  <Trash2 className="w-4 h-4" /> Reset All Progress
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-ems-red" />
                    Reset All Progress?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your study progress, XP, badges, quiz scores, bookmarks,
                    and completed simulations. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={() => {
                      resetProgress()
                      toast({ title: 'Progress Reset', description: 'All data has been cleared' })
                    }}
                    className="bg-ems-red hover:bg-ems-red/90"
                  >
                    Reset Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>

      {/* Accessibility */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Eye className="w-4 h-4" /> Accessibility
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              <div>
                <p className="text-sm font-medium">High Contrast Mode</p>
                <p className="text-xs text-muted-foreground">Increases text and border contrast</p>
              </div>
            </div>
            <Switch
              checked={settings.highContrast}
              onCheckedChange={(checked) => {
                updateSettings({ highContrast: checked })
                document.documentElement.classList.toggle('high-contrast', checked)
              }}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              <div>
                <p className="text-sm font-medium">Text-to-Speech</p>
                <p className="text-xs text-muted-foreground">Read key content aloud using Web Speech API</p>
              </div>
            </div>
            <Switch
              checked={settings.textToSpeech}
              onCheckedChange={(checked) => {
                updateSettings({ textToSpeech: checked })
                if (!checked && 'speechSynthesis' in window) {
                  speechSynthesis.cancel()
                }
              }}
            />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <RotateCcw className="w-4 h-4" />
              <div>
                <p className="text-sm font-medium">Reduced Motion</p>
                <p className="text-xs text-muted-foreground">Minimize animations and transitions</p>
              </div>
            </div>
            <Switch
              checked={settings.reducedMotion}
              onCheckedChange={(checked) => {
                updateSettings({ reducedMotion: checked })
              }}
            />
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Info className="w-4 h-4" /> About
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-ems-teal" />
            <span className="font-bold">EMS NCII TESDA Reviewer</span>
            <Badge variant="outline" className="text-[10px]">v2.0.0</Badge>
          </div>

          <p className="text-sm text-foreground/80">
            This app is designed to help EMS NCII TESDA candidates prepare for competency assessment.
            It covers essential topics including OSH, First Aid, BLS/CPR, Patient Assessment,
            Emergency Procedures, and Philippine EMS regulations.
          </p>

          <div className="p-3 rounded-lg bg-ems-red/5 border border-ems-red/10">
            <p className="text-xs text-foreground/70">
              <strong>Disclaimer:</strong> Content is for educational and review purposes only.
              Always refer to official TESDA and DOH guidelines. This app does not replace
              formal training or medical direction.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Reference Sources:</p>
            <ul className="text-xs text-foreground/60 space-y-0.5">
              <li>• TESDA Training Regulations for EMS NCII</li>
              <li>• AHA Guidelines for CPR and Emergency Cardiovascular Care (2025)</li>
              <li>• Department of Health (DOH) Philippines — Circulars & Memoranda</li>
              <li>• Republic Act 10932 (Universal Health Care Act)</li>
              <li>• Republic Act 10871 (Basic Life Support for Students Act)</li>
              <li>• NDRRMC Guidelines for Emergency Response</li>
              <li>• Philippine Red Cross — First Aid Manual</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
