'use client'

import React, { useState, useCallback, useRef, useEffect } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/store/app-store'
import {
  ZoomIn, ZoomOut, Eye, EyeOff, Info, Heart, Wind, Activity,
  Download, Maximize2, X, Filter, Move, RotateCcw, MousePointer2,
  ChevronRight, Sparkles, Wrench, Search, ChevronLeft, XCircle
} from 'lucide-react'

// ==================== ANATOMY DIAGRAMS ====================
interface AnatomyRegion {
  id: string
  name: string
  shortName: string
  description: string
  emsRelevance: string
  x: number
  y: number
  width: number
  height: number
  color: string // gradient color for this region
  icon?: string
}

const bodyRegions: AnatomyRegion[] = [
  { id: 'head', name: 'Head / Cranium', shortName: 'Head', description: 'Contains the brain, protected by the skull', emsRelevance: 'Assess for head trauma, signs of concussion, skull fractures. Check pupil response (GCS)', x: 38, y: 2, width: 24, height: 12, color: '#6366F1' },
  { id: 'neck', name: 'Neck / Cervical Spine', shortName: 'Neck', description: '7 cervical vertebrae protecting the spinal cord', emsRelevance: 'Cervical spine stabilization is critical in trauma. Never remove helmet without proper technique', x: 40, y: 14, width: 20, height: 8, color: '#8B5CF6' },
  { id: 'chest', name: 'Chest / Thorax', shortName: 'Chest', description: 'Contains heart, lungs, major vessels', emsRelevance: 'Assess for chest injuries: flail chest, tension pneumothorax, cardiac tamponade', x: 32, y: 22, width: 36, height: 18, color: '#3B82F6' },
  { id: 'heart', name: 'Heart', shortName: 'Heart', description: '4-chamber pump circulating blood', emsRelevance: 'CPR compressions target area. AED pad placement. Assess for MI symptoms', x: 40, y: 26, width: 16, height: 10, color: '#EF4444' },
  { id: 'abdomen', name: 'Abdomen', shortName: 'Abdomen', description: 'Contains digestive organs, spleen, liver, kidneys', emsRelevance: 'Assess for evisceration, internal bleeding, referred pain. LUQ = spleen, RUQ = liver', x: 32, y: 40, width: 36, height: 14, color: '#F59E0B' },
  { id: 'pelvis', name: 'Pelvis', shortName: 'Pelvis', description: 'Hip bones, bladder, reproductive organs', emsRelevance: 'Assess for pelvic fractures (do NOT compress). Major vascular injury risk', x: 34, y: 54, width: 32, height: 8, color: '#EC4899' },
  { id: 'left-arm', name: 'Left Upper Extremity', shortName: 'L. Arm', description: 'Humerus, radius, ulna, brachial artery', emsRelevance: 'Check distal pulse (radial). Splinting fractures. Blood pressure measurement', x: 10, y: 24, width: 18, height: 30, color: '#10B981' },
  { id: 'right-arm', name: 'Right Upper Extremity', shortName: 'R. Arm', description: 'Humerus, radius, ulna, brachial artery', emsRelevance: 'IV access site. Tourniquet application for hemorrhage control', x: 72, y: 24, width: 18, height: 30, color: '#10B981' },
  { id: 'left-leg', name: 'Left Lower Extremity', shortName: 'L. Leg', description: 'Femur, tibia, fibula, femoral artery', emsRelevance: 'Femur fractures can cause 1-2L blood loss. Traction splinting. Check distal pulse (dorsalis pedis)', x: 34, y: 62, width: 14, height: 30, color: '#06B6D4' },
  { id: 'right-leg', name: 'Right Lower Extremity', shortName: 'R. Leg', description: 'Femur, tibia, fibula, femoral artery', emsRelevance: 'Same assessment as left. Compare bilateral findings. Long bone injuries in MCI', x: 52, y: 62, width: 14, height: 30, color: '#06B6D4' },
]

const heartRegions: AnatomyRegion[] = [
  { id: 'ra', name: 'Right Atrium', shortName: 'RA', description: 'Receives deoxygenated blood from vena cava', emsRelevance: 'Central venous pressure assessment. Pacemaker lead placement', x: 35, y: 20, width: 20, height: 18, color: '#60A5FA' },
  { id: 'rv', name: 'Right Ventricle', shortName: 'RV', description: 'Pumps blood to lungs via pulmonary artery', emsRelevance: 'Right-sided heart failure. Cor pulmonale in COPD', x: 30, y: 45, width: 25, height: 25, color: '#3B82F6' },
  { id: 'la', name: 'Left Atrium', shortName: 'LA', description: 'Receives oxygenated blood from pulmonary veins', emsRelevance: 'Atrial fibrillation origin. Mitral valve assessment', x: 55, y: 20, width: 20, height: 18, color: '#F87171' },
  { id: 'lv', name: 'Left Ventricle', shortName: 'LV', description: 'Pumps oxygenated blood to body via aorta', emsRelevance: 'MI most commonly affects LAD territory. Heart failure. CPR force target', x: 50, y: 45, width: 25, height: 25, color: '#EF4444' },
  { id: 'aorta', name: 'Aorta', shortName: 'Aorta', description: 'Main artery carrying oxygenated blood from heart', emsRelevance: 'Aortic dissection - tearing chest pain. Aortic aneurysm. Blood pressure differential', x: 50, y: 5, width: 15, height: 15, color: '#F59E0B' },
  { id: 'svc', name: 'Superior Vena Cava', shortName: 'SVC', description: 'Returns blood from upper body to right atrium', emsRelevance: 'Central line placement. SVC syndrome', x: 35, y: 5, width: 12, height: 15, color: '#8B5CF6' },
]

const airwayRegions: AnatomyRegion[] = [
  { id: 'nose', name: 'Nasal Cavity', shortName: 'Nose', description: 'Warms, humidifies, and filters air', emsRelevance: 'Nasopharyngeal airway (NPA) insertion route. Epistaxis management', x: 30, y: 5, width: 20, height: 12, color: '#8B5CF6' },
  { id: 'oropharynx', name: 'Oropharynx', shortName: 'Oral', description: 'Oral passage to the throat', emsRelevance: 'Oropharyngeal airway (OPA) insertion. Suctioning. Jaw thrust maneuver', x: 35, y: 18, width: 30, height: 10, color: '#3B82F6' },
  { id: 'larynx', name: 'Larynx (Voice Box)', shortName: 'Larynx', description: 'Contains vocal cords, protects airway', emsRelevance: 'Cricothyroidotomy site. Vocal cord assessment. Intubation landmark', x: 40, y: 28, width: 20, height: 12, color: '#EF4444' },
  { id: 'trachea', name: 'Trachea', shortName: 'Trachea', description: 'Windpipe carrying air to bronchi', emsRelevance: 'Endotracheal tube placement. Tracheal deviation = tension pneumothorax', x: 42, y: 40, width: 16, height: 18, color: '#10B981' },
  { id: 'bronchi', name: 'Bronchi', shortName: 'Bronchi', description: 'Branches of trachea to each lung', emsRelevance: 'Right mainstem intubation (more common). Foreign body aspiration', x: 30, y: 58, width: 40, height: 10, color: '#F59E0B' },
  { id: 'lungs', name: 'Lungs', shortName: 'Lungs', description: 'Gas exchange organs (alveoli)', emsRelevance: 'Auscultation sites. Pneumothorax, hemothorax assessment. BVM ventilation', x: 15, y: 68, width: 70, height: 25, color: '#06B6D4' },
]

type DiagramType = 'body' | 'heart' | 'airway'

// ==================== SVG Gradient Definitions ====================
function SvgDefs() {
  return (
    <defs>
      {/* Soft shadow filter */}
      <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#000" floodOpacity="0.1" />
      </filter>
      {/* Glow filter for selected/hovered regions */}
      <filter id="regionGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur" />
        <feColorMatrix in="blur" type="matrix" values="0 0 0 0 0.18  0 0 0 0 0.77  0 0 0 0 0.71  0 0 0 0.4 0" result="glow" />
        <feMerge>
          <feMergeNode in="glow" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      {/* Subtle inner glow for body outlines */}
      <filter id="innerGlow" x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
        <feOffset dx="0" dy="0" />
        <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" />
        <feFlood floodColor="#2EC4B6" floodOpacity="0.15" />
        <feComposite in2="SourceAlpha" operator="in" />
        <feMerge>
          <feMergeNode in="SourceGraphic" />
          <feMergeNode />
        </feMerge>
      </filter>
      {/* Gradients for body outline */}
      <linearGradient id="bodyOutlineGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#64748B" stopOpacity="0.08" />
      </linearGradient>
      <linearGradient id="bodyStrokeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94A3B8" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#64748B" stopOpacity="0.3" />
      </linearGradient>
      {/* Heart gradient - soft, not intense */}
      <radialGradient id="heartFillGrad" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stopColor="#FECACA" stopOpacity="0.4" />
        <stop offset="70%" stopColor="#FCA5A5" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#F87171" stopOpacity="0.1" />
      </radialGradient>
      <linearGradient id="heartStrokeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F87171" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#EF4444" stopOpacity="0.4" />
      </linearGradient>
      {/* Airway gradient */}
      <linearGradient id="airwayFillGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#BFDBFE" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#93C5FD" stopOpacity="0.08" />
      </linearGradient>
      <linearGradient id="airwayStrokeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.3" />
      </linearGradient>
      {/* Label background gradient */}
      <linearGradient id="labelBgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="white" stopOpacity="0.92" />
        <stop offset="100%" stopColor="white" stopOpacity="0.85" />
      </linearGradient>
      {/* Dark mode label background */}
      <linearGradient id="labelBgGradDark" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#1E293B" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#0F172A" stopOpacity="0.88" />
      </linearGradient>
    </defs>
  )
}

// ==================== Interactive Diagram Component ====================
function InteractiveDiagram({ type }: { type: DiagramType }) {
  const [selectedRegion, setSelectedRegion] = useState<AnatomyRegion | null>(null)
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)
  const [zoom, setZoom] = useState(1)
  const [showLabels, setShowLabels] = useState(true)
  const [isPanning, setIsPanning] = useState(false)
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [panStart, setPanStart] = useState({ x: 0, y: 0 })
  const svgContainerRef = useRef<HTMLDivElement>(null)
  const { settings } = useAppStore()
  const isDark = settings.theme === 'dark'

  const regions = type === 'body' ? bodyRegions : type === 'heart' ? heartRegions : airwayRegions
  const title = type === 'body' ? 'Human Body (Anterior View)' : type === 'heart' ? 'Heart Anatomy' : 'Airway Anatomy'
  const icon = type === 'body' ? <Activity className="w-5 h-5" /> : type === 'heart' ? <Heart className="w-5 h-5" /> : <Wind className="w-5 h-5" />

  // Pan handlers
  const handlePanStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (zoom <= 1) return
    setIsPanning(true)
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    setPanStart({ x: clientX - panOffset.x, y: clientY - panOffset.y })
  }, [zoom, panOffset])

  const handlePanMove = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    if (!isPanning) return
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    setPanOffset({ x: clientX - panStart.x, y: clientY - panStart.y })
  }, [isPanning, panStart])

  const handlePanEnd = useCallback(() => {
    setIsPanning(false)
  }, [])

  const resetView = useCallback(() => {
    setZoom(1)
    setPanOffset({ x: 0, y: 0 })
  }, [])

  // Compute effective pan offset (reset when zoom <= 1)
  const effectivePanOffset = zoom <= 1 ? { x: 0, y: 0 } : panOffset

  // Get region color with opacity
  const getRegionFill = (region: AnatomyRegion, isSelected: boolean, isHovered: boolean) => {
    const baseOpacity = isSelected ? 0.35 : isHovered ? 0.25 : 0.12
    const color = region.color
    // Convert hex to rgba
    const r = parseInt(color.slice(1, 3), 16)
    const g = parseInt(color.slice(3, 5), 16)
    const b = parseInt(color.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${baseOpacity})`
  }

  const getRegionStroke = (region: AnatomyRegion, isSelected: boolean, isHovered: boolean) => {
    const opacity = isSelected ? 0.9 : isHovered ? 0.7 : 0.4
    const color = region.color
    const r = parseInt(color.slice(1, 3), 16)
    const g = parseInt(color.slice(3, 5), 16)
    const b = parseInt(color.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
  }

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}
            className="h-8 w-8 p-0"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </Button>
          <span className="text-xs text-muted-foreground min-w-[48px] text-center font-medium tabular-nums">
            {Math.round(zoom * 100)}%
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setZoom(Math.min(3, zoom + 0.25))}
            className="h-8 w-8 p-0"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </Button>
          <div className="w-px h-5 bg-border mx-1" />
          <Button
            variant="outline"
            size="sm"
            onClick={resetView}
            className="h-8 gap-1.5 text-xs"
            title="Reset View"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </Button>
          {zoom > 1 && (
            <span className="text-[10px] text-muted-foreground flex items-center gap-1 ml-1">
              <Move className="w-3 h-3" /> Drag to pan
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLabels(!showLabels)}
            className="h-8 gap-1.5 text-xs"
          >
            {showLabels ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showLabels ? 'Hide' : 'Show'} Labels
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Diagram */}
        <div className="md:col-span-1 lg:col-span-2">
          <Card className="overflow-hidden border-border/60">
            <CardContent className="p-0">
              {/* Title bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/40 bg-muted/20">
                <div className="p-1 rounded-md bg-primary/10 text-primary">
                  {icon}
                </div>
                <h3 className="font-semibold text-sm">{title}</h3>
                <div className="ml-auto flex items-center gap-1">
                  <span className="text-[10px] text-muted-foreground">
                    {regions.length} regions
                  </span>
                </div>
              </div>
              {/* SVG Container */}
              <div
                ref={svgContainerRef}
                className={cn(
                  'relative overflow-hidden bg-gradient-to-b from-muted/20 to-muted/5 min-h-[320px] sm:min-h-[420px]',
                  isPanning ? 'cursor-grabbing' : zoom > 1 ? 'cursor-grab' : 'cursor-default'
                )}
                onMouseDown={handlePanStart}
                onMouseMove={handlePanMove}
                onMouseUp={handlePanEnd}
                onMouseLeave={handlePanEnd}
                onTouchStart={handlePanStart}
                onTouchMove={handlePanMove}
                onTouchEnd={handlePanEnd}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-full svg-diagram-root"
                  style={{
                    transform: `scale(${zoom}) translate(${effectivePanOffset.x / zoom}px, ${effectivePanOffset.y / zoom}px)`,
                    transformOrigin: 'top left',
                    minWidth: '260px',
                    transition: isPanning ? 'none' : 'transform 0.2s ease-out',
                  }}
                >
                  <SvgDefs />

                  {/* Background body outline */}
                  {type === 'body' && (
                    <g filter="url(#softShadow)">
                      {/* Head - more anatomical */}
                      <ellipse
                        cx="50" cy="8" rx="12" ry="10"
                        fill="url(#bodyOutlineGrad)"
                        stroke="url(#bodyStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Torso */}
                      <path
                        d="M30 18 Q30 17 32 17 L68 17 Q70 17 70 18 L70 55 Q70 58 68 58 L32 58 Q30 58 30 55 Z"
                        fill="url(#bodyOutlineGrad)"
                        stroke="url(#bodyStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Left arm */}
                      <path
                        d="M30 20 Q28 20 26 22 L12 38 Q10 40 10 42 L10 56 Q10 58 12 58 L16 58 Q18 58 18 56 L20 42 L28 28 L30 26"
                        fill="url(#bodyOutlineGrad)"
                        stroke="url(#bodyStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Right arm */}
                      <path
                        d="M70 20 Q72 20 74 22 L88 38 Q90 40 90 42 L90 56 Q90 58 88 58 L84 58 Q82 58 82 56 L80 42 L72 28 L70 26"
                        fill="url(#bodyOutlineGrad)"
                        stroke="url(#bodyStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Left leg */}
                      <path
                        d="M32 58 L32 62 L34 62 L34 92 Q34 94 36 94 L44 94 Q46 94 46 92 L46 62 L48 62 L48 58"
                        fill="url(#bodyOutlineGrad)"
                        stroke="url(#bodyStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Right leg */}
                      <path
                        d="M52 58 L52 62 L54 62 L54 92 Q54 94 56 94 L64 94 Q66 94 66 92 L66 62 L68 62 L68 58"
                        fill="url(#bodyOutlineGrad)"
                        stroke="url(#bodyStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Center line */}
                      <line x1="50" y1="18" x2="50" y2="58" stroke="#94A3B8" strokeWidth="0.15" strokeDasharray="1 1" opacity="0.3" />
                    </g>
                  )}

                  {type === 'heart' && (
                    <g filter="url(#softShadow)">
                      {/* Heart shape - softer gradient */}
                      <path
                        d="M50 92 Q18 68 22 38 Q22 16 50 10 Q78 16 78 38 Q82 68 50 92Z"
                        fill="url(#heartFillGrad)"
                        stroke="url(#heartStrokeGrad)"
                        strokeWidth="0.5"
                      />
                      {/* Septum line (dividing left/right) */}
                      <line x1="50" y1="18" x2="50" y2="85" stroke="#F87171" strokeWidth="0.2" strokeDasharray="1.5 1" opacity="0.35" />
                      {/* AV plane line (dividing atria/ventricles) */}
                      <line x1="28" y1="42" x2="72" y2="42" stroke="#F87171" strokeWidth="0.2" strokeDasharray="1.5 1" opacity="0.35" />
                    </g>
                  )}

                  {type === 'airway' && (
                    <g filter="url(#softShadow)">
                      {/* Main airway tube */}
                      <path
                        d="M35 2 Q30 2 30 8 L30 50 Q30 55 35 58 L40 60 Q45 62 50 62 Q55 62 60 60 L65 58 Q70 55 70 50 L70 8 Q70 2 65 2 Z"
                        fill="url(#airwayFillGrad)"
                        stroke="url(#airwayStrokeGrad)"
                        strokeWidth="0.4"
                      />
                      {/* Lungs suggestion */}
                      <ellipse cx="30" cy="82" rx="18" ry="16" fill="url(#airwayFillGrad)" stroke="url(#airwayStrokeGrad)" strokeWidth="0.3" />
                      <ellipse cx="70" cy="82" rx="18" ry="16" fill="url(#airwayFillGrad)" stroke="url(#airwayStrokeGrad)" strokeWidth="0.3" />
                      {/* Center line */}
                      <line x1="50" y1="5" x2="50" y2="60" stroke="#60A5FA" strokeWidth="0.15" strokeDasharray="1 1" opacity="0.3" />
                    </g>
                  )}

                  {/* Clickable regions */}
                  {regions.map((region) => {
                    const isSelected = selectedRegion?.id === region.id
                    const isHovered = hoveredRegion === region.id
                    return (
                      <g
                        key={region.id}
                        onClick={() => setSelectedRegion(isSelected ? null : region)}
                        onMouseEnter={() => setHoveredRegion(region.id)}
                        onMouseLeave={() => setHoveredRegion(null)}
                        className="cursor-pointer svg-interactive-region"
                        filter={isSelected ? 'url(#regionGlow)' : isHovered ? 'url(#softShadow)' : undefined}
                        style={{ transition: 'filter 0.3s ease' }}
                      >
                        {/* Region rectangle with rounded corners */}
                        <rect
                          x={region.x}
                          y={region.y}
                          width={region.width}
                          height={region.height}
                          rx="3"
                          ry="3"
                          fill={getRegionFill(region, isSelected, isHovered)}
                          stroke={getRegionStroke(region, isSelected, isHovered)}
                          strokeWidth={isSelected ? 0.8 : isHovered ? 0.6 : 0.35}
                          className="svg-region-rect"
                          style={{
                            transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                          }}
                        />
                        {/* Hover/selected highlight border overlay */}
                        {(isSelected || isHovered) && (
                          <rect
                            x={region.x - 0.3}
                            y={region.y - 0.3}
                            width={region.width + 0.6}
                            height={region.height + 0.6}
                            rx="3.5"
                            ry="3.5"
                            fill="none"
                            stroke={region.color}
                            strokeWidth={isSelected ? 0.3 : 0.2}
                            strokeOpacity={isSelected ? 0.5 : 0.3}
                            strokeDasharray={isSelected ? 'none' : '1 0.5'}
                            style={{
                              transition: 'all 0.25s ease',
                            }}
                          />
                        )}
                        {/* Labels */}
                        {showLabels && (
                          <g className="pointer-events-none select-none">
                            {/* Label background pill */}
                            <rect
                              x={region.x + region.width / 2 - (region.shortName.length * 1.6 + 2)}
                              y={region.y + region.height / 2 - 2.5}
                              width={region.shortName.length * 3.2 + 4}
                              height={5}
                              rx="2.5"
                              ry="2.5"
                              fill={isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.92)'}
                              stroke={isSelected || isHovered ? region.color : 'rgba(148, 163, 184, 0.3)'}
                              strokeWidth={0.2}
                              style={{ transition: 'all 0.2s ease' }}
                            />
                            {/* Label text */}
                            <text
                              x={region.x + region.width / 2}
                              y={region.y + region.height / 2 + 1}
                              textAnchor="middle"
                              fontSize="2.8"
                              fontFamily="Inter, system-ui, sans-serif"
                              fill={isSelected || isHovered ? region.color : isDark ? '#CBD5E1' : '#334155'}
                              fontWeight={isSelected ? 700 : 600}
                              letterSpacing="0.02em"
                              style={{ transition: 'fill 0.2s ease' }}
                            >
                              {region.shortName}
                            </text>
                          </g>
                        )}
                      </g>
                    )
                  })}
                </svg>

                {/* Zoom level indicator */}
                {zoom !== 1 && (
                  <div className="absolute bottom-2 right-2 bg-background/80 backdrop-blur-sm rounded-md px-2 py-1 text-[10px] text-muted-foreground border border-border/40">
                    {Math.round(zoom * 100)}%
                  </div>
                )}
              </div>
              {/* Prompt */}
              <div className="px-4 py-2 border-t border-border/30 bg-muted/10 flex items-center justify-center gap-2">
                <MousePointer2 className="w-3 h-3 text-muted-foreground/60" />
                <p className="text-[11px] text-muted-foreground/70">
                  {selectedRegion ? 'Click another region to explore, or click the same to deselect' : 'Click a region on the diagram to see details — hover to preview'}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Info panel */}
        <div className="space-y-3 md:col-span-1">
          {selectedRegion ? (
            <Card className="border-primary/20 overflow-hidden animate-in fade-in-0 slide-in-from-right-2 duration-300">
              {/* Color header bar */}
              <div
                className="h-1.5"
                style={{ background: `linear-gradient(90deg, ${selectedRegion.color}, ${selectedRegion.color}88)` }}
              />
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: selectedRegion.color }}
                  >
                    {selectedRegion.shortName.slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm leading-tight">{selectedRegion.name}</h4>
                    <p className="text-[10px] text-muted-foreground">{type === 'body' ? 'Body Region' : type === 'heart' ? 'Heart Chamber' : 'Airway Structure'}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">Description</p>
                    <p className="text-sm leading-relaxed">{selectedRegion.description}</p>
                  </div>
                  <div
                    className="p-3 rounded-xl border"
                    style={{
                      backgroundColor: `${selectedRegion.color}08`,
                      borderColor: `${selectedRegion.color}25`,
                    }}
                  >
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-3 h-3" style={{ color: selectedRegion.color }} />
                      <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: selectedRegion.color }}>EMS Relevance</p>
                    </div>
                    <p className="text-sm leading-relaxed">{selectedRegion.emsRelevance}</p>
                  </div>
                </div>
                {/* Quick navigation to next region */}
                <div className="mt-3 pt-3 border-t border-border/40">
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                    onClick={() => {
                      const idx = regions.findIndex(r => r.id === selectedRegion.id)
                      const next = regions[(idx + 1) % regions.length]
                      setSelectedRegion(next)
                    }}
                  >
                    Next region <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="border-dashed border-border/60">
              <CardContent className="p-6 text-center">
                <div className="w-14 h-14 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-3">
                  <Info className="w-7 h-7 text-muted-foreground/40" />
                </div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Explore the Diagram</p>
                <p className="text-xs text-muted-foreground/70 leading-relaxed">
                  Click on any highlighted region to view its description and EMS clinical relevance. Hover to preview.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 justify-center">
                  {regions.slice(0, 5).map(r => (
                    <span
                      key={r.id}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border border-border/40 bg-muted/30"
                      style={{ color: r.color }}
                    >
                      {r.shortName}
                    </span>
                  ))}
                  {regions.length > 5 && (
                    <span className="text-[10px] text-muted-foreground">+{regions.length - 5} more</span>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Region quick list */}
          <Card className="border-border/40">
            <CardContent className="p-3">
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">All Regions</p>
              <div className="space-y-0.5 max-h-48 overflow-y-auto custom-scrollbar">
                {regions.map(r => (
                  <button
                    key={r.id}
                    className={cn(
                      'w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-left text-xs transition-all',
                      selectedRegion?.id === r.id
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'
                    )}
                    onClick={() => setSelectedRegion(selectedRegion?.id === r.id ? null : r)}
                  >
                    <div
                      className="w-2.5 h-2.5 rounded-sm flex-shrink-0"
                      style={{ backgroundColor: r.color, opacity: selectedRegion?.id === r.id ? 1 : 0.5 }}
                    />
                    <span className="min-w-0 break-words">{r.name}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ==================== EQUIPMENT GALLERY ====================
interface EquipmentItem {
  id: string
  name: string
  shortName: string
  purpose: string
  image: string
  category: string
  color: string
}

const equipmentData: EquipmentItem[] = [
  {
    id: 'stretcher',
    name: 'Stretcher (Gurney)',
    shortName: 'Stretcher',
    purpose: 'The workhorse of every ambulance call — the stretcher is the platform upon which lives are carried to safety. Used to safely transport patients from the scene of an emergency to the ambulance and into the hospital, it supports immobilization, comfort, and dignity during the most vulnerable moments of a person\'s life.',
    image: '/equipment/equipment_p1_img1.png',
    category: 'Transport',
    color: '#6366F1',
  },
  {
    id: 'aed',
    name: 'Automated External Defibrillator (AED)',
    shortName: 'AED',
    purpose: 'When a heart stutters into chaos, the AED speaks the language of salvation. This portable electronic device analyzes heart rhythms and delivers a therapeutic shock to restore normal rhythm in cases of sudden cardiac arrest — the difference between life and death measured in minutes.',
    image: '/equipment/equipment_p1_img2.png',
    category: 'Cardiac',
    color: '#EF4444',
  },
  {
    id: 'bvm',
    name: 'Bag-Valve-Mask (BVM / Ambu Bag)',
    shortName: 'BVM',
    purpose: 'A hand-held device that breathes life back into still lungs. The BVM is used to provide positive pressure ventilation to patients who are not breathing or breathing inadequately, allowing rescuers to manually push oxygen into the lungs with each squeeze of the bag.',
    image: '/equipment/equipment_p1_img3.png',
    category: 'Airway',
    color: '#3B82F6',
  },
  {
    id: 'oxygen-tank',
    name: 'Oxygen Tank with Regulator',
    shortName: 'O₂ Tank',
    purpose: 'The invisible elixir of survival — compressed oxygen stored in portable cylinders, delivered through a regulator that controls flow rate. Essential for treating hypoxia, respiratory distress, carbon monoxide poisoning, and virtually any condition where the body craves more oxygen than the air alone can provide.',
    image: '/equipment/equipment_p2_img1.png',
    category: 'Respiratory',
    color: '#06B6D4',
  },
  {
    id: 'suction-unit',
    name: 'Portable Suction Unit',
    shortName: 'Suction',
    purpose: 'When airways fill with blood, vomit, or secretions, the suction unit stands as the guardian of every breath. This device creates negative pressure to quickly clear a patient\'s airway of obstructive fluids and materials, ensuring the path for oxygen remains open and unobstructed.',
    image: '/equipment/equipment_p2_img2.png',
    category: 'Airway',
    color: '#8B5CF6',
  },
  {
    id: 'spine-board',
    name: 'Spine Board (Backboard)',
    shortName: 'Backboard',
    purpose: 'A rigid slab of protection that transforms chaos into stillness. Used to immobilize patients with suspected spinal injuries during extrication and transport, the spine board prevents further damage to the spinal cord by keeping the entire vertebral column aligned and motionless.',
    image: '/equipment/equipment_p2_img3.png',
    category: 'Immobilization',
    color: '#F59E0B',
  },
  {
    id: 'c-collar',
    name: 'Cervical Collar (C-Collar)',
    shortName: 'C-Collar',
    purpose: 'Wrapping the neck in cautious embrace, the cervical collar cradles the cervical spine in protective stillness. Applied to patients with potential neck injuries to prevent flexion, extension, and rotation of the head, it is often the first immobilization device placed on a trauma patient.',
    image: '/equipment/equipment_p2_img4.png',
    category: 'Immobilization',
    color: '#EC4899',
  },
  {
    id: 'pulse-oximeter',
    name: 'Pulse Oximeter',
    shortName: 'Pulse Ox',
    purpose: 'A silent sentinel that clips onto a fingertip and reads the body\'s oxygen story through light. This non-invasive device measures oxygen saturation (SpO₂) and pulse rate in real time, providing critical data that guides oxygen therapy and respiratory treatment decisions.',
    image: '/equipment/equipment_p2_img5.png',
    category: 'Monitoring',
    color: '#10B981',
  },
  {
    id: 'blood-pressure-cuff',
    name: 'Sphygmomanometer (Blood Pressure Cuff)',
    shortName: 'BP Cuff',
    purpose: 'The classic instrument that reads the pressure of life surging through arteries. Used to measure systolic and diastolic blood pressure, it helps paramedics assess cardiovascular stability, detect shock, and monitor the hemodynamic status of patients across every type of emergency.',
    image: '/equipment/equipment_p3_img1.png',
    category: 'Monitoring',
    color: '#14B8A6',
  },
  {
    id: 'ecg-monitor',
    name: 'ECG / Cardiac Monitor',
    shortName: 'ECG',
    purpose: 'A window into the electrical symphony of the heart. The portable ECG monitor displays real-time cardiac rhythms, detects arrhythmias, ST-segment changes, and heart rate trends — enabling paramedics to identify life-threatening conditions like myocardial infarction en route to the hospital.',
    image: '/equipment/equipment_p3_img2.png',
    category: 'Cardiac',
    color: '#EF4444',
  },
  {
    id: 'iv-set',
    name: 'IV Fluid Administration Set',
    shortName: 'IV Set',
    purpose: 'A lifeline threaded through a vein — the IV set delivers fluids, medications, and blood products directly into the circulatory system. Used for fluid resuscitation in shock, medication administration, and maintaining venous access for critical interventions during emergency transport.',
    image: '/equipment/equipment_p3_img3.png',
    category: 'Circulatory',
    color: '#6366F1',
  },
  {
    id: 'trauma-kit',
    name: 'Trauma First Aid Kit',
    shortName: 'Trauma Kit',
    purpose: 'The battlefield surgeon\'s descendant, packed into a rugged bag. Contains bandages, gauze, hemostatic agents, tourniquets, airway adjuncts, splints, medications, and other supplies needed to control bleeding, dress wounds, and stabilize injuries in the field before hospital arrival.',
    image: '/equipment/equipment_p3_img4.png',
    category: 'Trauma',
    color: '#DC2626',
  },
  {
    id: 'nebulizer',
    name: 'Nebulizer',
    shortName: 'Nebulizer',
    purpose: 'Transforming liquid medication into a fine mist that drifts deep into the lungs. The nebulizer is used to administer bronchodilators and anti-inflammatory medications to patients experiencing asthma attacks, COPD exacerbations, and other forms of acute respiratory distress.',
    image: '/equipment/equipment_p3_img5.png',
    category: 'Respiratory',
    color: '#0891B2',
  },
  {
    id: 'glucometer',
    name: 'Glucometer (Blood Glucose Meter)',
    shortName: 'Glucometer',
    purpose: 'A single drop of blood reveals the metabolic truth within. This handheld device measures blood glucose levels rapidly, helping paramedics identify and treat hypoglycemia and hyperglycemia — conditions that can mimic stroke, seizures, or altered mental status.',
    image: '/equipment/equipment_p4_img1.png',
    category: 'Diagnostics',
    color: '#F97316',
  },
  {
    id: 'stethoscope',
    name: 'Stethoscope',
    shortName: 'Stethoscope',
    purpose: 'The timeless instrument that allows the healer to listen to the body\'s inner voices. Used for auscultation of heart sounds, breath sounds, and blood pressure measurement, the stethoscope remains one of the most fundamental diagnostic tools carried by every EMS professional.',
    image: '/equipment/equipment_p4_img2.png',
    category: 'Diagnostics',
    color: '#7C3AED',
  },
]

const equipmentCategories = ['All', 'Airway', 'Cardiac', 'Circulatory', 'Diagnostics', 'Immobilization', 'Monitoring', 'Respiratory', 'Transport', 'Trauma']

function EquipmentGallery() {
  const [selectedItem, setSelectedItem] = useState<EquipmentItem | null>(null)
  const [filterCategory, setFilterCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = equipmentData.filter(item => {
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.purpose.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortName.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="space-y-4 overflow-hidden w-full min-w-0">
      {/* Header with search */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search equipment..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg border border-border/60 bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all"
          />
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Wrench className="w-3.5 h-3.5" />
          <span>{filteredItems.length} of {equipmentData.length} items</span>
        </div>
      </div>

      {/* Category filter pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
        {equipmentCategories.map(cat => (
          <button
            key={cat}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all border',
              filterCategory === cat
                ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                : 'bg-muted/50 text-muted-foreground hover:bg-muted border-border/40 hover:border-border/60'
            )}
            onClick={() => setFilterCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 max-w-full min-w-0">
        {filteredItems.map((item, idx) => (
          <Card
            key={item.id}
            className={cn(
              'group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-lg border-border/50 hover:border-primary/30',
              selectedItem?.id === item.id && 'ring-2 ring-primary/40 border-primary/50'
            )}
            onClick={() => setSelectedItem(selectedItem?.id === item.id ? null : item)}
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <CardContent className="p-0">
              {/* Image container */}
              <div
                className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted/40 to-muted/10 flex items-center justify-center p-1.5 sm:p-2 min-w-0"
                style={{
                  background: `linear-gradient(135deg, ${item.color}08, ${item.color}03)`
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 max-w-full max-h-full"
                />
                {/* Category badge */}
                <div
                  className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full text-[8px] font-semibold text-white shadow-sm"
                  style={{ backgroundColor: item.color }}
                >
                  {item.category}
                </div>
              </div>
              {/* Text content */}
              <div className="p-3 space-y-1">
                <div className="flex items-start gap-1.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <h4 className="text-xs sm:text-sm font-semibold leading-tight line-clamp-2 break-words">{item.name}</h4>
                </div>
                <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed line-clamp-2 break-words">
                  {item.purpose}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty state */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-3">
            <Search className="w-8 h-8 text-muted-foreground/30" />
          </div>
          <p className="text-sm font-medium text-muted-foreground">No equipment found</p>
          <p className="text-xs text-muted-foreground/60 mt-1">Try adjusting your search or filter</p>
        </div>
      )}

      {/* Detail Panel */}
      {selectedItem && (
        <Card className="border-primary/20 overflow-hidden animate-in fade-in-0 slide-in-from-bottom-3 duration-300">
          {/* Color header bar */}
          <div
            className="h-1.5"
            style={{ background: `linear-gradient(90deg, ${selectedItem.color}, ${selectedItem.color}88)` }}
          />
          <CardContent className="p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              {/* Equipment image */}
              <div
                className="w-full max-w-xs aspect-[4/3] sm:w-40 sm:h-40 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-muted/30 to-muted/10 flex items-center justify-center p-2 sm:p-3 border border-border/30"
                style={{
                  background: `linear-gradient(135deg, ${selectedItem.color}10, ${selectedItem.color}05)`
                }}
              >
                <img
                  src={selectedItem.image}
                  alt={selectedItem.name}
                  loading="lazy"
                  className="w-full h-full object-contain max-w-full"
                />
              </div>
              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <div
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: selectedItem.color }}
                      />
                      <Badge
                        variant="secondary"
                        className="text-[10px] px-2 py-0"
                        style={{
                          backgroundColor: `${selectedItem.color}15`,
                          color: selectedItem.color,
                          borderColor: `${selectedItem.color}30`
                        }}
                      >
                        {selectedItem.category}
                      </Badge>
                    </div>
                    <h3 className="font-bold text-base sm:text-lg leading-tight break-words">{selectedItem.name}</h3>
                  </div>
                  <button
                    className="p-1 rounded-md hover:bg-muted/50 transition-colors"
                    onClick={() => setSelectedItem(null)}
                  >
                    <XCircle className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
                <div
                  className="p-3 rounded-xl border mt-2"
                  style={{
                    backgroundColor: `${selectedItem.color}06`,
                    borderColor: `${selectedItem.color}20`,
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3 h-3" style={{ color: selectedItem.color }} />
                    <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: selectedItem.color }}>Purpose & Usage</p>
                  </div>
                  <p className="text-sm leading-relaxed break-words">{selectedItem.purpose}</p>
                </div>
                {/* Navigation */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/30">
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                    onClick={() => {
                      const idx = equipmentData.findIndex(e => e.id === selectedItem.id)
                      const prev = equipmentData[(idx - 1 + equipmentData.length) % equipmentData.length]
                      setSelectedItem(prev)
                    }}
                  >
                    <ChevronLeft className="w-3 h-3" /> Previous
                  </button>
                  <span className="text-[10px] text-muted-foreground">
                    {equipmentData.findIndex(e => e.id === selectedItem.id) + 1} / {equipmentData.length}
                  </span>
                  <button
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1"
                    onClick={() => {
                      const idx = equipmentData.findIndex(e => e.id === selectedItem.id)
                      const next = equipmentData[(idx + 1) % equipmentData.length]
                      setSelectedItem(next)
                    }}
                  >
                    Next <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// ==================== INFOGRAPHICS ====================
interface Infographic {
  id: string
  title: string
  category: string
  color: string
  icon: React.ReactNode
  content: React.ReactNode
}

const infographics: Infographic[] = [
  {
    id: 'cpr-steps',
    title: 'CPR Steps (AHA 2025)',
    category: 'CPR',
    color: '#EF4444',
    icon: <Heart className="w-4 h-4" />,
    content: (
      <div className="space-y-2.5">
        <h3 className="font-bold text-center text-ems-red mb-3">CPR Steps — AHA 2025</h3>
        {[
          { step: 1, text: 'Verify scene safety', detail: 'Ensure BSI precautions' },
          { step: 2, text: 'Check responsiveness', detail: 'Tap and shout "Are you okay?"' },
          { step: 3, text: 'Call for help / Activate EMS', detail: '911 or local emergency number' },
          { step: 4, text: 'Get AED if available', detail: 'Send someone to retrieve AED' },
          { step: 5, text: 'Check breathing (5-10 sec)', detail: 'Look for chest rise. Agonal = NO breathing' },
          { step: 6, text: 'Begin chest compressions', detail: '30:2 ratio. Rate: 100-120/min. Depth: 2-2.4 inches' },
          { step: 7, text: 'Give 2 rescue breaths', detail: '1 second each, visible chest rise' },
          { step: 8, text: 'Use AED when available', detail: 'Follow prompts. Minimize interruptions' },
        ].map((item) => (
          <div key={item.step} className="flex items-start gap-3 p-2.5 rounded-xl bg-gradient-to-r from-red-50/80 to-red-50/30 dark:from-red-950/20 dark:to-red-950/10 border border-red-100/60 dark:border-red-900/30">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-red-500 to-red-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
              {item.step}
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight">{item.text}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'aed-steps',
    title: 'AED Operation Steps',
    category: 'CPR',
    color: '#3B82F6',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-2.5">
        <h3 className="font-bold text-center text-primary mb-3">AED Operation Steps</h3>
        {[
          { step: 1, text: 'Power ON the AED', detail: 'Press power button or open lid' },
          { step: 2, text: 'Expose chest & attach pads', detail: 'Right upper chest, left lower ribs' },
          { step: 3, text: 'Clear the patient', detail: 'Stop CPR. No one touching patient' },
          { step: 4, text: 'AED analyzes rhythm', detail: 'Do NOT touch patient during analysis' },
          { step: 5, text: 'If shock advised — CLEAR & SHOCK', detail: 'Ensure no one touching. Press shock button' },
          { step: 6, text: 'Resume CPR immediately', detail: '2 minutes (5 cycles) before re-analyze' },
        ].map((item) => (
          <div key={item.step} className="flex items-start gap-3 p-2.5 rounded-xl bg-gradient-to-r from-blue-50/80 to-blue-50/30 dark:from-blue-950/20 dark:to-blue-950/10 border border-blue-100/60 dark:border-blue-900/30">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white flex items-center justify-center text-xs font-bold flex-shrink-0 shadow-sm">
              {item.step}
            </div>
            <div>
              <p className="font-semibold text-sm leading-tight">{item.text}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'choking',
    title: 'Choking — Adult & Infant',
    category: 'First Aid',
    color: '#EF4444',
    icon: <Wind className="w-4 h-4" />,
    content: (
      <div className="space-y-3">
        <h3 className="font-bold text-center text-ems-red mb-2">Choking Management</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-red-50/80 to-red-50/30 dark:from-red-950/20 dark:to-red-950/10 border border-red-200/50 dark:border-red-900/30">
            <h4 className="font-semibold text-sm mb-2 text-ems-red flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">A</span>
              Adult / Child (1yr+)
            </h4>
            <ul className="space-y-1 text-xs leading-relaxed">
              <li className="flex gap-1.5"><span className="text-red-400">•</span>Conscious: 5 back blows → 5 abdominal thrusts (Heimlich)</li>
              <li className="flex gap-1.5"><span className="text-red-400">•</span>Become unconscious: Lower to ground, call for help</li>
              <li className="flex gap-1.5"><span className="text-red-400">•</span>Begin CPR (look in mouth before breaths)</li>
              <li className="flex gap-1.5"><span className="text-red-400">•</span>Each time open mouth: look for object</li>
              <li className="flex gap-1.5"><span className="text-red-400">•</span>If see object: finger sweep (only if visible)</li>
            </ul>
          </div>
          <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-br from-blue-50/80 to-blue-50/30 dark:from-blue-950/20 dark:to-blue-950/10 border border-blue-200/50 dark:border-blue-900/30">
            <h4 className="font-semibold text-sm mb-2 text-primary flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full bg-blue-500 text-white text-[10px] flex items-center justify-center font-bold">I</span>
              Infant (&lt;1yr)
            </h4>
            <ul className="space-y-1 text-xs leading-relaxed">
              <li className="flex gap-1.5"><span className="text-blue-400">•</span>Conscious: 5 back blows → 5 chest thrusts</li>
              <li className="flex gap-1.5"><span className="text-blue-400">•</span>Support head & neck, face-down on forearm</li>
              <li className="flex gap-1.5"><span className="text-blue-400">•</span>Back blows: between shoulder blades</li>
              <li className="flex gap-1.5"><span className="text-blue-400">•</span>Chest thrusts: 2 fingers, center of chest</li>
              <li className="flex gap-1.5"><span className="text-blue-400">•</span>Unconscious: Begin infant CPR</li>
              <li className="flex gap-1.5"><span className="text-blue-400">•</span>Do NOT use abdominal thrusts</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'start-triage',
    title: 'START Triage System',
    category: 'Triage',
    color: '#F59E0B',
    icon: <Filter className="w-4 h-4" />,
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-primary mb-2">START Triage Flowchart</h3>
        <div className="space-y-1.5">
          {[
            { q: 'Can the patient walk?', yes: 'MINOR (Green)', no: 'Continue assessment', color: '#22C55E', yesBg: 'from-green-50 to-green-50/30 dark:from-green-950/20 dark:to-green-950/10', yesBorder: 'border-green-200/50 dark:border-green-900/30' },
            { q: 'Is the patient breathing?', yes: '', no: 'Position airway → Not breathing? → DECEASED (Black)', color: '#EAB308', yesBg: 'from-yellow-50 to-yellow-50/30 dark:from-yellow-950/20 dark:to-yellow-950/10', yesBorder: 'border-yellow-200/50 dark:border-yellow-900/30' },
            { q: 'Breathing after positioning?', yes: 'Continue → Respiratory rate > 30? → IMMEDIATE (Red)', no: 'DECEASED (Black)', color: '#3B82F6', yesBg: 'from-blue-50 to-blue-50/30 dark:from-blue-950/20 dark:to-blue-950/10', yesBorder: 'border-blue-200/50 dark:border-blue-900/30' },
            { q: 'Respiratory rate ≤ 30?', yes: 'Check perfusion → Cap refill > 2 sec or HR > 120? → IMMEDIATE (Red)', no: '', color: '#F97316', yesBg: 'from-orange-50 to-orange-50/30 dark:from-orange-950/20 dark:to-orange-950/10', yesBorder: 'border-orange-200/50 dark:border-orange-900/30' },
            { q: 'Cap refill ≤ 2 sec & HR ≤ 120?', yes: 'Check mental status → Cannot follow commands? → IMMEDIATE (Red)', no: '', color: '#8B5CF6', yesBg: 'from-purple-50 to-purple-50/30 dark:from-purple-950/20 dark:to-purple-950/10', yesBorder: 'border-purple-200/50 dark:border-purple-900/30' },
            { q: 'Can follow commands?', yes: 'DELAYED (Yellow)', no: '', color: '#EAB308', yesBg: 'from-yellow-50 to-yellow-50/30 dark:from-yellow-950/20 dark:to-yellow-950/10', yesBorder: 'border-yellow-200/50 dark:border-yellow-900/30' },
          ].map((item, i) => (
            <div key={i} className={cn('p-2.5 rounded-xl border bg-gradient-to-r', item.yesBg, item.yesBorder)}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                <span className="font-semibold text-xs">{item.q}</span>
              </div>
              <p className="text-[11px] text-muted-foreground ml-5 leading-relaxed">
                {item.yes && <span className="text-foreground font-medium">YES → {item.yes}</span>}
                {item.yes && item.no && ' | '}
                {item.no && <span className="text-ems-red font-medium">{item.no}</span>}
              </p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'burn-classification',
    title: 'Burn Classification',
    category: 'Trauma',
    color: '#F97316',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-ems-red mb-2">Burn Classification</h3>
        <div className="space-y-1.5">
          {[
            { type: 'Superficial (1st Degree)', desc: 'Epidermis only', signs: 'Red, painful, dry, no blisters', example: 'Sunburn', gradient: 'from-yellow-50 to-amber-50/30 dark:from-yellow-950/20 dark:to-amber-950/10', border: 'border-yellow-200/60 dark:border-yellow-800/40', dot: '#EAB308' },
            { type: 'Partial Thickness (2nd Degree)', desc: 'Epidermis + part of dermis', signs: 'Red, blistered, extremely painful, wet appearance', example: 'Scald burn, contact burn', gradient: 'from-orange-50 to-orange-50/30 dark:from-orange-950/20 dark:to-orange-950/10', border: 'border-orange-200/60 dark:border-orange-800/40', dot: '#F97316' },
            { type: 'Full Thickness (3rd Degree)', desc: 'Epidermis + entire dermis', signs: 'White/brown/black, charred, painless (nerve damage), dry/leathery', example: 'Flame burn, electrical burn', gradient: 'from-red-50 to-red-50/30 dark:from-red-950/20 dark:to-red-950/10', border: 'border-red-200/60 dark:border-red-800/40', dot: '#EF4444' },
            { type: 'Deep Full Thickness (4th Degree)', desc: 'Through skin to muscle/bone', signs: 'Charred, eschar, involves fat/muscle/bone', example: 'High-voltage electrical, prolonged flame', gradient: 'from-gray-50 to-gray-100/30 dark:from-gray-900/20 dark:to-gray-800/10', border: 'border-gray-200/60 dark:border-gray-700/40', dot: '#6B7280' },
          ].map((item) => (
            <div key={item.type} className={cn('p-3 rounded-xl border bg-gradient-to-r', item.gradient, item.border)}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.dot }} />
                <h4 className="font-semibold text-xs">{item.type}</h4>
              </div>
              <p className="text-[11px] text-muted-foreground">{item.desc}</p>
              <p className="text-xs mt-1"><strong>Signs:</strong> {item.signs}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5"><strong>Example:</strong> {item.example}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'sample-history',
    title: 'SAMPLE History Mnemonic',
    category: 'Assessment',
    color: '#3B82F6',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-1.5">
        <h3 className="font-bold text-center text-primary mb-2">SAMPLE History</h3>
        {[
          { letter: 'S', meaning: 'Signs/Symptoms', desc: 'What is the patient complaining of? What do you observe?', color: '#EF4444' },
          { letter: 'A', meaning: 'Allergies', desc: 'Any known allergies to medications, food, or environmental factors?', color: '#F97316' },
          { letter: 'M', meaning: 'Medications', desc: 'Current medications? Prescriptions, OTC, herbal supplements?', color: '#EAB308' },
          { letter: 'P', meaning: 'Past Medical History', desc: 'Previous illnesses, surgeries, hospitalizations, chronic conditions?', color: '#22C55E' },
          { letter: 'L', meaning: 'Last Oral Intake', desc: 'When and what did the patient last eat or drink?', color: '#3B82F6' },
          { letter: 'E', meaning: 'Events Leading Up', desc: 'What happened? What caused the incident? Mechanism of injury?', color: '#8B5CF6' },
        ].map((item) => (
          <div key={item.letter} className="flex items-start gap-3 p-2 rounded-xl bg-muted/30 border border-border/40">
            <div
              className="w-8 h-8 rounded-lg text-white flex items-center justify-center text-sm font-bold flex-shrink-0 shadow-sm"
              style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}CC)` }}
            >
              {item.letter}
            </div>
            <div>
              <p className="font-semibold text-xs">{item.meaning}</p>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'dcap-btls',
    title: 'DCAP-BTLS Visual Reference',
    category: 'Assessment',
    color: '#8B5CF6',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-primary mb-2">DCAP-BTLS</h3>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { letter: 'D', meaning: 'Deformities', icon: '🦴', color: '#EF4444' },
            { letter: 'C', meaning: 'Contusions', icon: '🟣', color: '#8B5CF6' },
            { letter: 'A', meaning: 'Abrasions', icon: '🩹', color: '#F97316' },
            { letter: 'P', meaning: 'Punctures', icon: '💉', color: '#EF4444' },
            { letter: 'B', meaning: 'Burns', icon: '🔥', color: '#F59E0B' },
            { letter: 'T', meaning: 'Tenderness', icon: '😣', color: '#3B82F6' },
            { letter: 'L', meaning: 'Lacerations', icon: '🩸', color: '#EF4444' },
            { letter: 'S', meaning: 'Swelling', icon: '📈', color: '#22C55E' },
          ].map((item) => (
            <div key={item.letter} className="flex items-center gap-2 p-2.5 rounded-xl bg-muted/30 border border-border/40">
              <span className="text-base">{item.icon}</span>
              <div>
                <span className="font-bold text-xs" style={{ color: item.color }}>{item.letter}</span>
                <span className="text-[11px] ml-1">{item.meaning}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[11px] text-muted-foreground text-center mt-1">
          Used during physical examination in secondary survey
        </p>
      </div>
    ),
  },
  {
    id: 'avpu-scale',
    title: 'AVPU Scale',
    category: 'Assessment',
    color: '#22C55E',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-1.5">
        <h3 className="font-bold text-center text-primary mb-2">AVPU Scale</h3>
        {[
          { letter: 'A', meaning: 'Alert', desc: 'Patient is awake, responsive, oriented', color: '#22C55E' },
          { letter: 'V', meaning: 'Verbal', desc: 'Responds only to verbal stimuli (voice)', color: '#EAB308' },
          { letter: 'P', meaning: 'Pain', desc: 'Responds only to painful stimuli', color: '#F97316' },
          { letter: 'U', meaning: 'Unresponsive', desc: 'No response to any stimulus', color: '#EF4444' },
        ].map((item) => (
          <div key={item.letter} className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/30 border border-border/40">
            <div
              className="w-10 h-10 rounded-xl text-white flex items-center justify-center text-lg font-bold flex-shrink-0 shadow-sm"
              style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}BB)` }}
            >
              {item.letter}
            </div>
            <div>
              <p className="font-semibold text-xs">{item.meaning}</p>
              <p className="text-[11px] text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'gcs-chart',
    title: 'Glasgow Coma Scale',
    category: 'Assessment',
    color: '#3B82F6',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-2.5">
        <h3 className="font-bold text-center text-primary mb-1">Glasgow Coma Scale (GCS)</h3>
        <div className="space-y-2.5">
          {[
            {
              category: 'Eye Opening (E)',
              color: '#3B82F6',
              items: [
                { score: 4, label: 'Spontaneous' },
                { score: 3, label: 'To voice' },
                { score: 2, label: 'To pain' },
                { score: 1, label: 'None' },
              ],
            },
            {
              category: 'Verbal Response (V)',
              color: '#22C55E',
              items: [
                { score: 5, label: 'Oriented' },
                { score: 4, label: 'Confused' },
                { score: 3, label: 'Inappropriate words' },
                { score: 2, label: 'Incomprehensible sounds' },
                { score: 1, label: 'None' },
              ],
            },
            {
              category: 'Motor Response (M)',
              color: '#8B5CF6',
              items: [
                { score: 6, label: 'Obeys commands' },
                { score: 5, label: 'Localizes pain' },
                { score: 4, label: 'Withdrawal' },
                { score: 3, label: 'Abnormal flexion' },
                { score: 2, label: 'Extension' },
                { score: 1, label: 'None' },
              ],
            },
          ].map((cat) => (
            <div key={cat.category}>
              <h4 className="font-semibold text-xs mb-1 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                {cat.category}
              </h4>
              <div className="space-y-0.5">
                {cat.items.map((item) => (
                  <div key={item.score} className="flex items-center gap-2 p-1.5 rounded-lg bg-muted/20">
                    <span
                      className="w-5 h-5 rounded-md text-white text-[10px] flex items-center justify-center font-bold flex-shrink-0"
                      style={{ backgroundColor: cat.color }}
                    >
                      {item.score}
                    </span>
                    <span className="text-xs">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-2.5 rounded-xl bg-gradient-to-r from-red-50/80 to-red-50/30 dark:from-red-950/20 dark:to-red-950/10 border border-red-200/50 dark:border-red-900/30 text-center">
          <p className="text-[11px] font-semibold text-ems-red">Score Range: 3 (worst) – 15 (best)</p>
          <p className="text-[10px] text-muted-foreground mt-0.5">GCS ≤ 8 = Intubation indicated | GCS 9-12 = Moderate | GCS 13-15 = Mild</p>
        </div>
      </div>
    ),
  },
  {
    id: 'scene-sizeup',
    title: 'Scene Size-Up Checklist',
    category: 'First Aid',
    color: '#10B981',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-1.5">
        <h3 className="font-bold text-center text-primary mb-2">Scene Size-Up</h3>
        {[
          { step: 1, text: 'Scene Safety', desc: 'Ensure the scene is safe for you and the patient. BSI precautions.', color: '#EF4444' },
          { step: 2, text: 'MOI/NOI', desc: 'Determine Mechanism of Injury or Nature of Illness', color: '#F97316' },
          { step: 3, text: 'Number of Patients', desc: 'Count patients. Is this an MCI?', color: '#EAB308' },
          { step: 4, text: 'Call for Additional Resources', desc: 'Request backup, MCI protocol, special rescue', color: '#3B82F6' },
          { step: 5, text: 'C-Spine Consideration', desc: 'Consider cervical spine immobilization based on MOI', color: '#8B5CF6' },
        ].map((item) => (
          <div key={item.step} className="flex items-start gap-3 p-2 rounded-xl bg-muted/30 border border-border/40">
            <div
              className="w-6 h-6 rounded-lg text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 shadow-sm"
              style={{ background: `linear-gradient(135deg, ${item.color}, ${item.color}CC)` }}
            >
              {item.step}
            </div>
            <div>
              <p className="font-semibold text-xs">{item.text}</p>
              <p className="text-[11px] text-muted-foreground">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'ppe-donning',
    title: 'PPE Donning & Doffing Sequence',
    category: 'First Aid',
    color: '#2EC4B6',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-3">
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-teal-50/80 to-teal-50/30 dark:from-teal-950/20 dark:to-teal-950/10 border border-teal-200/50 dark:border-teal-900/30">
          <h4 className="font-semibold text-xs mb-2 text-ems-teal flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-teal-500 text-white text-[10px] flex items-center justify-center font-bold">→</span>
            Donning (Putting On) Sequence
          </h4>
          <ol className="space-y-0.5 text-xs list-decimal ml-4">
            <li>Perform hand hygiene</li>
            <li>Put on gown</li>
            <li>Put on mask/respirator</li>
            <li>Put on goggles/face shield</li>
            <li>Put on gloves (over gown cuffs)</li>
          </ol>
        </div>
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-red-50/80 to-red-50/30 dark:from-red-950/20 dark:to-red-950/10 border border-red-200/50 dark:border-red-900/30">
          <h4 className="font-semibold text-xs mb-2 text-ems-red flex items-center gap-1.5">
            <span className="w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-bold">←</span>
            Doffing (Taking Off) Sequence
          </h4>
          <ol className="space-y-0.5 text-xs list-decimal ml-4">
            <li>Remove gloves (peel off carefully)</li>
            <li>Perform hand hygiene</li>
            <li>Remove gown (unfasten & pull away)</li>
            <li>Perform hand hygiene</li>
            <li>Remove goggles/face shield</li>
            <li>Perform hand hygiene</li>
            <li>Remove mask/respirator</li>
            <li>Perform hand hygiene</li>
          </ol>
        </div>
      </div>
    ),
  },
  {
    id: 'shock-types',
    title: 'Shock Types Comparison',
    category: 'Trauma',
    color: '#EF4444',
    icon: <Activity className="w-4 h-4" />,
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-ems-red mb-1">Shock Types</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-[11px]">
            <thead>
              <tr className="bg-muted/50">
                <th className="px-2 py-1.5 text-left font-semibold rounded-tl-lg">Type</th>
                <th className="px-2 py-1.5 text-left font-semibold">Cause</th>
                <th className="px-2 py-1.5 text-left font-semibold rounded-tr-lg">Key Signs</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type: 'Hypovolemic', cause: 'Blood/fluid loss', signs: 'Tachycardia, pale, cool, delayed cap refill', color: '#EF4444' },
                { type: 'Cardiogenic', cause: 'Heart pump failure', signs: 'JVD, crackles, chest pain, cyanosis', color: '#3B82F6' },
                { type: 'Distributive (Septic)', cause: 'Infection → vasodilation', signs: 'Warm, flushed, high HR, fever', color: '#F97316' },
                { type: 'Distributive (Anaphylactic)', cause: 'Allergic reaction', signs: 'Urticaria, wheezing, edema, hypotension', color: '#EAB308' },
                { type: 'Distributive (Neurogenic)', cause: 'Spinal cord injury', signs: 'Warm, dry skin BELOW injury, bradycardia', color: '#8B5CF6' },
                { type: 'Obstructive', cause: 'Physical obstruction', signs: 'JVD, muffled heart sounds, pulsus paradoxus', color: '#6B7280' },
              ].map((row, i) => (
                <tr key={row.type} className={i % 2 === 0 ? 'bg-card' : 'bg-muted/15'}>
                  <td className="px-2 py-1.5 font-semibold">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: row.color }} />
                      {row.type}
                    </div>
                  </td>
                  <td className="px-2 py-1.5">{row.cause}</td>
                  <td className="px-2 py-1.5">{row.signs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ),
  },
]

const infographicCategories = ['All', 'CPR', 'First Aid', 'Triage', 'Assessment', 'Trauma']

const categoryColors: Record<string, string> = {
  'CPR': '#EF4444',
  'First Aid': '#22C55E',
  'Triage': '#F59E0B',
  'Assessment': '#3B82F6',
  'Trauma': '#F97316',
}

export function InfographicGallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = activeCategory === 'All' ? infographics : infographics.filter((ig) => ig.category === activeCategory)

  return (
    <div className="content-transition space-y-4 overflow-hidden w-full">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {infographicCategories.map((cat) => {
          const color = categoryColors[cat]
          return (
            <button
              key={cat}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border',
                activeCategory === cat
                  ? 'text-white shadow-sm'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted border-border/40'
              )}
              style={activeCategory === cat ? {
                background: `linear-gradient(135deg, ${color}, ${color}CC)`,
                borderColor: `${color}40`,
              } : undefined}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {/* Gallery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ig) => {
          const isExpanded = expandedId === ig.id
          return (
            <Card
              key={ig.id}
              className={cn(
                'cursor-pointer transition-all duration-300 overflow-hidden group',
                'hover:shadow-lg hover:-translate-y-0.5',
                'border-border/50',
                isExpanded && 'sm:col-span-2 lg:col-span-3'
              )}
              onClick={() => setExpandedId(isExpanded ? null : ig.id)}
            >
              {/* Color accent bar */}
              <div className="h-1" style={{ background: `linear-gradient(90deg, ${ig.color}, ${ig.color}44)` }} />
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg" style={{ backgroundColor: `${ig.color}15`, color: ig.color }}>
                      {ig.icon}
                    </div>
                    <h3 className="font-semibold text-sm">{ig.title}</h3>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] font-medium"
                    style={{ borderColor: `${ig.color}40`, color: ig.color }}
                  >
                    {ig.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {isExpanded ? (
                  <div className="content-transition overflow-x-auto">{ig.content}</div>
                ) : (
                  <div className="h-28 overflow-hidden opacity-50 relative rounded-lg">
                    <div className="scale-75 origin-top-left w-[133%]">{ig.content}</div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-card" />
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] text-muted-foreground bg-background/80 backdrop-blur-sm px-2.5 py-1 rounded-full border border-border/30">
                      Click to expand
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

// ==================== VISUAL SECTION ====================
export function VisualSection() {
  const { activeSubSection, setActiveSubSection } = useAppStore()
  const [diagramType, setDiagramType] = useState<DiagramType>('body')

  const defaultTab = activeSubSection || 'diagrams'

  const diagramOptions: { type: DiagramType; label: string; icon: React.ReactNode; color: string }[] = [
    { type: 'body', label: 'Human Body', icon: <Activity className="w-4 h-4" />, color: '#6366F1' },
    { type: 'heart', label: 'Heart', icon: <Heart className="w-4 h-4" />, color: '#EF4444' },
    { type: 'airway', label: 'Airway', icon: <Wind className="w-4 h-4" />, color: '#3B82F6' },
  ]

  return (
    <Tabs
      defaultValue={defaultTab}
      value={activeSubSection || undefined}
      onValueChange={(v) => setActiveSubSection(v)}
      className="content-transition overflow-hidden w-full"
    >
      <TabsList className="w-full justify-start mb-4 overflow-x-auto flex-nowrap scrollbar-none">
        <TabsTrigger value="diagrams" className="text-xs sm:text-sm flex-shrink-0 px-2 sm:px-3">Diagrams</TabsTrigger>
        <TabsTrigger value="equipment" className="text-xs sm:text-sm flex-shrink-0 px-2 sm:px-3">Equipment</TabsTrigger>
        <TabsTrigger value="infographics" className="text-xs sm:text-sm flex-shrink-0 px-2 sm:px-3">Infographics</TabsTrigger>
      </TabsList>
      <TabsContent value="diagrams">
        <div className="space-y-4">
          {/* Diagram type selector - enhanced with color indicators */}
          <div className="flex flex-wrap gap-2">
            {diagramOptions.map((d) => (
              <button
                key={d.type}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all border',
                  diagramType === d.type
                    ? 'text-white shadow-md'
                    : 'bg-muted/50 text-muted-foreground hover:bg-muted border-border/40 hover:border-border/60'
                )}
                style={diagramType === d.type ? {
                  background: `linear-gradient(135deg, ${d.color}, ${d.color}CC)`,
                  borderColor: `${d.color}60`,
                } : undefined}
                onClick={() => setDiagramType(d.type)}
              >
                {d.icon} {d.label}
              </button>
            ))}
          </div>
          <InteractiveDiagram type={diagramType} />
        </div>
      </TabsContent>
      <TabsContent value="equipment">
        <EquipmentGallery />
      </TabsContent>
      <TabsContent value="infographics">
        <InfographicGallery />
      </TabsContent>
    </Tabs>
  )
}
