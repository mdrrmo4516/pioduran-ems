'use client'

import React, { useState } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAppStore } from '@/store/app-store'
import {
  ZoomIn, ZoomOut, Eye, EyeOff, Info, Heart, Wind, Activity,
  Download, Maximize2, X, Filter
} from 'lucide-react'

// ==================== ANATOMY DIAGRAMS ====================
interface AnatomyRegion {
  id: string
  name: string
  description: string
  emsRelevance: string
  x: number
  y: number
  width: number
  height: number
}

const bodyRegions: AnatomyRegion[] = [
  { id: 'head', name: 'Head / Cranium', description: 'Contains the brain, protected by the skull', emsRelevance: 'Assess for head trauma, signs of concussion, skull fractures. Check pupil response (GCS)', x: 38, y: 2, width: 24, height: 12 },
  { id: 'neck', name: 'Neck / Cervical Spine', description: '7 cervical vertebrae protecting the spinal cord', emsRelevance: 'Cervical spine stabilization is critical in trauma. Never remove helmet without proper technique', x: 40, y: 14, width: 20, height: 8 },
  { id: 'chest', name: 'Chest / Thorax', description: 'Contains heart, lungs, major vessels', emsRelevance: 'Assess for chest injuries: flail chest, tension pneumothorax, cardiac tamponade', x: 32, y: 22, width: 36, height: 18 },
  { id: 'heart', name: 'Heart', description: '4-chamber pump circulating blood', emsRelevance: 'CPR compressions target area. AED pad placement. Assess for MI symptoms', x: 40, y: 26, width: 16, height: 10 },
  { id: 'abdomen', name: 'Abdomen', description: 'Contains digestive organs, spleen, liver, kidneys', emsRelevance: 'Assess for evisceration, internal bleeding, referred pain. LUQ = spleen, RUQ = liver', x: 32, y: 40, width: 36, height: 14 },
  { id: 'pelvis', name: 'Pelvis', description: 'Hip bones, bladder, reproductive organs', emsRelevance: 'Assess for pelvic fractures (do NOT compress). Major vascular injury risk', x: 34, y: 54, width: 32, height: 8 },
  { id: 'left-arm', name: 'Left Upper Extremity', description: 'Humerus, radius, ulna, brachial artery', emsRelevance: 'Check distal pulse (radial). Splinting fractures. Blood pressure measurement', x: 10, y: 24, width: 18, height: 30 },
  { id: 'right-arm', name: 'Right Upper Extremity', description: 'Humerus, radius, ulna, brachial artery', emsRelevance: 'IV access site. Tourniquet application for hemorrhage control', x: 72, y: 24, width: 18, height: 30 },
  { id: 'left-leg', name: 'Left Lower Extremity', description: 'Femur, tibia, fibula, femoral artery', emsRelevance: 'Femur fractures can cause 1-2L blood loss. Traction splinting. Check distal pulse (dorsalis pedis)', x: 34, y: 62, width: 14, height: 30 },
  { id: 'right-leg', name: 'Right Lower Extremity', description: 'Femur, tibia, fibula, femoral artery', emsRelevance: 'Same assessment as left. Compare bilateral findings. Long bone injuries in MCI', x: 52, y: 62, width: 14, height: 30 },
]

const heartRegions: AnatomyRegion[] = [
  { id: 'ra', name: 'Right Atrium', description: 'Receives deoxygenated blood from vena cava', emsRelevance: 'Central venous pressure assessment. Pacemaker lead placement', x: 35, y: 20, width: 20, height: 18 },
  { id: 'rv', name: 'Right Ventricle', description: 'Pumps blood to lungs via pulmonary artery', emsRelevance: 'Right-sided heart failure. Cor pulmonale in COPD', x: 30, y: 45, width: 25, height: 25 },
  { id: 'la', name: 'Left Atrium', description: 'Receives oxygenated blood from pulmonary veins', emsRelevance: 'Atrial fibrillation origin. Mitral valve assessment', x: 55, y: 20, width: 20, height: 18 },
  { id: 'lv', name: 'Left Ventricle', description: 'Pumps oxygenated blood to body via aorta', emsRelevance: 'MI most commonly affects LAD territory. Heart failure. CPR force target', x: 50, y: 45, width: 25, height: 25 },
  { id: 'aorta', name: 'Aorta', description: 'Main artery carrying oxygenated blood from heart', emsRelevance: 'Aortic dissection - tearing chest pain. Aortic aneurysm. Blood pressure differential', x: 50, y: 5, width: 15, height: 15 },
  { id: 'svc', name: 'Superior Vena Cava', description: 'Returns blood from upper body to right atrium', emsRelevance: 'Central line placement. SVC syndrome', x: 35, y: 5, width: 12, height: 15 },
]

const airwayRegions: AnatomyRegion[] = [
  { id: 'nose', name: 'Nasal Cavity', description: 'Warms, humidifies, and filters air', emsRelevance: 'Nasopharyngeal airway (NPA) insertion route. Epistaxis management', x: 30, y: 5, width: 20, height: 12 },
  { id: 'oropharynx', name: 'Oropharynx', description: 'Oral passage to the throat', emsRelevance: 'Oropharyngeal airway (OPA) insertion. Suctioning. Jaw thrust maneuver', x: 35, y: 18, width: 30, height: 10 },
  { id: 'larynx', name: 'Larynx (Voice Box)', description: 'Contains vocal cords, protects airway', emsRelevance: 'Cricothyroidotomy site. Vocal cord assessment. Intubation landmark', x: 40, y: 28, width: 20, height: 12 },
  { id: 'trachea', name: 'Trachea', description: 'Windpipe carrying air to bronchi', emsRelevance: 'Endotracheal tube placement. Tracheal deviation = tension pneumothorax', x: 42, y: 40, width: 16, height: 18 },
  { id: 'bronchi', name: 'Bronchi', description: 'Branches of trachea to each lung', emsRelevance: 'Right mainstem intubation (more common). Foreign body aspiration', x: 30, y: 58, width: 40, height: 10 },
  { id: 'lungs', name: 'Lungs', description: 'Gas exchange organs (alveoli)', emsRelevance: 'Auscultation sites. Pneumothorax, hemothorax assessment. BVM ventilation', x: 15, y: 68, width: 70, height: 25 },
]

type DiagramType = 'body' | 'heart' | 'airway'

function InteractiveDiagram({ type }: { type: DiagramType }) {
  const [selectedRegion, setSelectedRegion] = useState<AnatomyRegion | null>(null)
  const [zoom, setZoom] = useState(1)
  const [showLabels, setShowLabels] = useState(true)

  const regions = type === 'body' ? bodyRegions : type === 'heart' ? heartRegions : airwayRegions
  const title = type === 'body' ? 'Human Body (Anterior View)' : type === 'heart' ? 'Heart Anatomy' : 'Airway Anatomy'
  const icon = type === 'body' ? <Activity className="w-5 h-5" /> : type === 'heart' ? <Heart className="w-5 h-5" /> : <Wind className="w-5 h-5" />

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(0.5, zoom - 0.25))}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <span className="text-xs text-muted-foreground min-w-[40px] text-center">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(2, zoom + 0.25))}>
            <ZoomIn className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowLabels(!showLabels)}
            className="gap-1"
          >
            {showLabels ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showLabels ? 'Hide' : 'Show'} Labels
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Diagram */}
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-3">
                {icon}
                <h3 className="font-semibold text-sm">{title}</h3>
              </div>
              <div className="relative overflow-auto rounded-lg bg-muted/30" style={{ minHeight: '400px' }}>
                <svg
                  viewBox="0 0 100 100"
                  className="w-full"
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'top left', minWidth: '300px' }}
                >
                  {/* Background body outline */}
                  {type === 'body' && (
                    <g>
                      <ellipse cx="50" cy="8" rx="12" ry="10" fill="currentColor" className="text-primary/10" stroke="currentColor" strokeWidth="0.5" />
                      <rect x="30" y="18" rx="5" width="40" height="40" fill="currentColor" className="text-primary/5" stroke="currentColor" strokeWidth="0.5" />
                      <rect x="10" y="22" rx="3" width="16" height="35" fill="currentColor" className="text-primary/5" stroke="currentColor" strokeWidth="0.5" />
                      <rect x="74" y="22" rx="3" width="16" height="35" fill="currentColor" className="text-primary/5" stroke="currentColor" strokeWidth="0.5" />
                      <rect x="32" y="60" rx="3" width="16" height="35" fill="currentColor" className="text-primary/5" stroke="currentColor" strokeWidth="0.5" />
                      <rect x="52" y="60" rx="3" width="16" height="35" fill="currentColor" className="text-primary/5" stroke="currentColor" strokeWidth="0.5" />
                    </g>
                  )}
                  {type === 'heart' && (
                    <g>
                      <path d="M50 90 Q20 70 25 40 Q25 20 50 15 Q75 20 75 40 Q80 70 50 90Z" fill="currentColor" className="text-ems-red/10" stroke="currentColor" strokeWidth="0.5" />
                    </g>
                  )}
                  {type === 'airway' && (
                    <g>
                      <rect x="30" y="0" rx="5" width="40" height="100" fill="currentColor" className="text-primary/5" stroke="currentColor" strokeWidth="0.5" />
                    </g>
                  )}

                  {/* Clickable regions */}
                  {regions.map((region) => (
                    <g key={region.id} onClick={() => setSelectedRegion(selectedRegion?.id === region.id ? null : region)} className="cursor-pointer">
                      <rect
                        x={region.x}
                        y={region.y}
                        width={region.width}
                        height={region.height}
                        rx="2"
                        fill={selectedRegion?.id === region.id ? '#2EC4B6' : '#1E3A5F'}
                        fillOpacity={selectedRegion?.id === region.id ? 0.4 : 0.2}
                        stroke={selectedRegion?.id === region.id ? '#2EC4B6' : '#1E3A5F'}
                        strokeWidth={selectedRegion?.id === region.id ? 1 : 0.5}
                        className="transition-all"
                      />
                      {showLabels && (
                        <text
                          x={region.x + region.width / 2}
                          y={region.y + region.height / 2 + 1.5}
                          textAnchor="middle"
                          fontSize="2.5"
                          fill={selectedRegion?.id === region.id ? '#2EC4B6' : '#1E3A5F'}
                          fontWeight="bold"
                          className="pointer-events-none select-none"
                        >
                          {region.name.split('/')[0].trim().split(' ').slice(0, 2).join(' ')}
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">Click on a region to learn more</p>
            </CardContent>
          </Card>
        </div>

        {/* Info panel */}
        <div>
          {selectedRegion ? (
            <Card className="border-ems-teal/30">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Info className="w-4 h-4 text-ems-teal" />
                  <h4 className="font-semibold text-sm">{selectedRegion.name}</h4>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-1">Description</p>
                    <p className="text-sm">{selectedRegion.description}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-ems-teal/5 border border-ems-teal/20">
                    <p className="text-xs font-semibold text-ems-teal mb-1">EMS Relevance</p>
                    <p className="text-sm">{selectedRegion.emsRelevance}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-4 text-center">
                <Info className="w-8 h-8 mx-auto mb-2 text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">Click a region on the diagram to see details</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

// ==================== INFOGRAPHICS ====================
interface Infographic {
  id: string
  title: string
  category: string
  content: React.ReactNode
}

const infographics: Infographic[] = [
  {
    id: 'cpr-steps',
    title: 'CPR Steps (AHA 2025)',
    category: 'CPR',
    content: (
      <div className="space-y-3">
        <h3 className="font-bold text-center text-ems-red mb-4">CPR Steps — AHA 2025</h3>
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
          <div key={item.step} className="flex items-start gap-3 p-2 rounded-lg bg-ems-red/5">
            <div className="w-8 h-8 rounded-full bg-ems-red text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
              {item.step}
            </div>
            <div>
              <p className="font-semibold text-sm">{item.text}</p>
              <p className="text-xs text-muted-foreground">{item.detail}</p>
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
    content: (
      <div className="space-y-3">
        <h3 className="font-bold text-center text-primary mb-4">AED Operation Steps</h3>
        {[
          { step: 1, text: 'Power ON the AED', detail: 'Press power button or open lid' },
          { step: 2, text: 'Expose chest & attach pads', detail: 'Right upper chest, left lower ribs' },
          { step: 3, text: 'Clear the patient', detail: 'Stop CPR. No one touching patient' },
          { step: 4, text: 'AED analyzes rhythm', detail: 'Do NOT touch patient during analysis' },
          { step: 5, text: 'If shock advised — CLEAR & SHOCK', detail: 'Ensure no one touching. Press shock button' },
          { step: 6, text: 'Resume CPR immediately', detail: '2 minutes (5 cycles) before re-analyze' },
        ].map((item) => (
          <div key={item.step} className="flex items-start gap-3 p-2 rounded-lg bg-primary/5">
            <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold flex-shrink-0">
              {item.step}
            </div>
            <div>
              <p className="font-semibold text-sm">{item.text}</p>
              <p className="text-xs text-muted-foreground">{item.detail}</p>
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
    content: (
      <div className="space-y-4">
        <h3 className="font-bold text-center text-ems-red mb-2">Choking Management</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-ems-red/5 border border-ems-red/20">
            <h4 className="font-semibold text-sm mb-2 text-ems-red">Adult / Child (1yr+)</h4>
            <ul className="space-y-1.5 text-sm">
              <li>• Conscious: 5 back blows → 5 abdominal thrusts (Heimlich)</li>
              <li>• Become unconscious: Lower to ground, call for help</li>
              <li>• Begin CPR (look in mouth before breaths)</li>
              <li>• Each time open mouth: look for object</li>
              <li>• If see object: finger sweep (only if visible)</li>
            </ul>
          </div>
          <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
            <h4 className="font-semibold text-sm mb-2 text-primary">Infant (&lt;1yr)</h4>
            <ul className="space-y-1.5 text-sm">
              <li>• Conscious: 5 back blows → 5 chest thrusts</li>
              <li>• Support head & neck, face-down on forearm</li>
              <li>• Back blows: between shoulder blades</li>
              <li>• Chest thrusts: 2 fingers, center of chest</li>
              <li>• Unconscious: Begin infant CPR</li>
              <li>• Do NOT use abdominal thrusts</li>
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
    content: (
      <div className="space-y-3">
        <h3 className="font-bold text-center text-primary mb-2">START Triage Flowchart</h3>
        <div className="space-y-2">
          {[
            { q: 'Can the patient walk?', yes: 'MINOR (Green)', no: 'Continue assessment', color: 'bg-green-500' },
            { q: 'Is the patient breathing?', yes: '', no: 'Position airway → Not breathing? → DECEASED (Black)', color: 'bg-yellow-500' },
            { q: 'Breathing after positioning?', yes: 'Continue → Respiratory rate > 30? → IMMEDIATE (Red)', no: 'DECEASED (Black)', color: 'bg-blue-500' },
            { q: 'Respiratory rate ≤ 30?', yes: 'Check perfusion → Cap refill > 2 sec or HR > 120? → IMMEDIATE (Red)', no: '', color: 'bg-orange-500' },
            { q: 'Cap refill ≤ 2 sec & HR ≤ 120?', yes: 'Check mental status → Cannot follow commands? → IMMEDIATE (Red)', no: '', color: 'bg-purple-500' },
            { q: 'Can follow commands?', yes: 'DELAYED (Yellow)', no: '', color: 'bg-yellow-500' },
          ].map((item, i) => (
            <div key={i} className="p-3 rounded-lg border border-border">
              <div className="flex items-center gap-2 mb-1">
                <div className={cn('w-3 h-3 rounded-full', item.color)} />
                <span className="font-semibold text-sm">{item.q}</span>
              </div>
              <p className="text-xs text-muted-foreground ml-5">
                {item.yes && <span className="text-foreground">YES → {item.yes}</span>}
                {item.yes && item.no && ' | '}
                {item.no && <span className="text-ems-red">{item.no}</span>}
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
    content: (
      <div className="space-y-3">
        <h3 className="font-bold text-center text-ems-red mb-2">Burn Classification</h3>
        <div className="space-y-2">
          {[
            { type: 'Superficial (1st Degree)', desc: 'Epidermis only', signs: 'Red, painful, dry, no blisters', example: 'Sunburn', color: 'bg-yellow-100 border-yellow-300 dark:bg-yellow-900/30 dark:border-yellow-700' },
            { type: 'Partial Thickness (2nd Degree)', desc: 'Epidermis + part of dermis', signs: 'Red, blistered, extremely painful, wet appearance', example: 'Scald burn, contact burn', color: 'bg-orange-100 border-orange-300 dark:bg-orange-900/30 dark:border-orange-700' },
            { type: 'Full Thickness (3rd Degree)', desc: 'Epidermis + entire dermis', signs: 'White/brown/black, charred, painless (nerve damage), dry/leathery', example: 'Flame burn, electrical burn', color: 'bg-red-100 border-red-300 dark:bg-red-900/30 dark:border-red-700' },
            { type: 'Deep Full Thickness (4th Degree)', desc: 'Through skin to muscle/bone', signs: 'Charred, eschar, involves fat/muscle/bone', example: 'High-voltage electrical, prolonged flame', color: 'bg-gray-100 border-gray-400 dark:bg-gray-800/30 dark:border-gray-600' },
          ].map((item) => (
            <div key={item.type} className={cn('p-3 rounded-lg border', item.color)}>
              <h4 className="font-semibold text-sm">{item.type}</h4>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
              <p className="text-sm mt-1"><strong>Signs:</strong> {item.signs}</p>
              <p className="text-xs text-muted-foreground mt-1"><strong>Example:</strong> {item.example}</p>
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
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-primary mb-3">SAMPLE History</h3>
        {[
          { letter: 'S', meaning: 'Signs/Symptoms', desc: 'What is the patient complaining of? What do you observe?' },
          { letter: 'A', meaning: 'Allergies', desc: 'Any known allergies to medications, food, or environmental factors?' },
          { letter: 'M', meaning: 'Medications', desc: 'Current medications? Prescriptions, OTC, herbal supplements?' },
          { letter: 'P', meaning: 'Past Medical History', desc: 'Previous illnesses, surgeries, hospitalizations, chronic conditions?' },
          { letter: 'L', meaning: 'Last Oral Intake', desc: 'When and what did the patient last eat or drink?' },
          { letter: 'E', meaning: 'Events Leading Up', desc: 'What happened? What caused the incident? Mechanism of injury?' },
        ].map((item) => (
          <div key={item.letter} className="flex items-start gap-3 p-2 rounded-lg bg-primary/5">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold flex-shrink-0">
              {item.letter}
            </div>
            <div>
              <p className="font-semibold text-sm">{item.meaning}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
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
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-primary mb-3">DCAP-BTLS</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { letter: 'D', meaning: 'Deformities', icon: '🦴' },
            { letter: 'C', meaning: 'Contusions', icon: '🟣' },
            { letter: 'A', meaning: 'Abrasions', icon: '🩹' },
            { letter: 'P', meaning: 'Punctures/Penetrations', icon: '💉' },
            { letter: 'B', meaning: 'Burns', icon: '🔥' },
            { letter: 'T', meaning: 'Tenderness', icon: '😣' },
            { letter: 'L', meaning: 'Lacerations', icon: '🩸' },
            { letter: 'S', meaning: 'Swelling', icon: '📈' },
          ].map((item) => (
            <div key={item.letter} className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 border border-border">
              <span className="text-xl">{item.icon}</span>
              <div>
                <span className="font-bold text-primary">{item.letter}</span>
                <span className="text-sm ml-1">{item.meaning}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground text-center mt-2">
          Used during physical examination in secondary survey
        </p>
      </div>
    ),
  },
  {
    id: 'avpu-scale',
    title: 'AVPU Scale',
    category: 'Assessment',
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-primary mb-3">AVPU Scale</h3>
        {[
          { letter: 'A', meaning: 'Alert', desc: 'Patient is awake, responsive, oriented', color: 'bg-green-500' },
          { letter: 'V', meaning: 'Verbal', desc: 'Responds only to verbal stimuli (voice)', color: 'bg-yellow-500' },
          { letter: 'P', meaning: 'Pain', desc: 'Responds only to painful stimuli', color: 'bg-orange-500' },
          { letter: 'U', meaning: 'Unresponsive', desc: 'No response to any stimulus', color: 'bg-red-500' },
        ].map((item) => (
          <div key={item.letter} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
            <div className={cn('w-12 h-12 rounded-full text-white flex items-center justify-center text-xl font-bold flex-shrink-0', item.color)}>
              {item.letter}
            </div>
            <div>
              <p className="font-semibold text-sm">{item.meaning}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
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
    content: (
      <div className="space-y-3">
        <h3 className="font-bold text-center text-primary mb-2">Glasgow Coma Scale (GCS)</h3>
        <div className="space-y-3">
          {[
            {
              category: 'Eye Opening (E)',
              items: [
                { score: 4, label: 'Spontaneous' },
                { score: 3, label: 'To voice' },
                { score: 2, label: 'To pain' },
                { score: 1, label: 'None' },
              ],
            },
            {
              category: 'Verbal Response (V)',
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
              <h4 className="font-semibold text-sm mb-1">{cat.category}</h4>
              <div className="space-y-1">
                {cat.items.map((item) => (
                  <div key={item.score} className="flex items-center gap-2 p-1.5 rounded bg-muted/30">
                    <span className="w-6 h-6 rounded bg-primary text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
                      {item.score}
                    </span>
                    <span className="text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-ems-red/5 border border-ems-red/20 text-center">
          <p className="text-xs font-semibold text-ems-red">Score Range: 3 (worst) – 15 (best)</p>
          <p className="text-xs text-muted-foreground mt-1">GCS ≤ 8 = Intubation indicated | GCS 9-12 = Moderate | GCS 13-15 = Mild</p>
        </div>
      </div>
    ),
  },
  {
    id: 'scene-sizeup',
    title: 'Scene Size-Up Checklist',
    category: 'First Aid',
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-primary mb-3">Scene Size-Up</h3>
        {[
          { step: 1, text: 'Scene Safety', desc: 'Ensure the scene is safe for you and the patient. BSI precautions.' },
          { step: 2, text: 'MOI/NOI', desc: 'Determine Mechanism of Injury or Nature of Illness' },
          { step: 3, text: 'Number of Patients', desc: 'Count patients. Is this an MCI?' },
          { step: 4, text: 'Call for Additional Resources', desc: 'Request backup, MCI protocol, special rescue' },
          { step: 5, text: 'C-Spine Consideration', desc: 'Consider cervical spine immobilization based on MOI' },
        ].map((item) => (
          <div key={item.step} className="flex items-start gap-3 p-2 rounded-lg bg-primary/5">
            <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold flex-shrink-0">
              {item.step}
            </div>
            <div>
              <p className="font-semibold text-sm">{item.text}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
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
    content: (
      <div className="space-y-4">
        <div className="p-4 rounded-lg bg-ems-teal/5 border border-ems-teal/20">
          <h4 className="font-semibold text-sm mb-2 text-ems-teal">Donning (Putting On) Sequence</h4>
          <ol className="space-y-1 text-sm list-decimal ml-4">
            <li>Perform hand hygiene</li>
            <li>Put on gown</li>
            <li>Put on mask/respirator</li>
            <li>Put on goggles/face shield</li>
            <li>Put on gloves (over gown cuffs)</li>
          </ol>
        </div>
        <div className="p-4 rounded-lg bg-ems-red/5 border border-ems-red/20">
          <h4 className="font-semibold text-sm mb-2 text-ems-red">Doffing (Taking Off) Sequence</h4>
          <ol className="space-y-1 text-sm list-decimal ml-4">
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
    content: (
      <div className="space-y-2">
        <h3 className="font-bold text-center text-ems-red mb-2">Shock Types</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-muted">
                <th className="px-2 py-1.5 text-left">Type</th>
                <th className="px-2 py-1.5 text-left">Cause</th>
                <th className="px-2 py-1.5 text-left">Key Signs</th>
              </tr>
            </thead>
            <tbody>
              {[
                { type: 'Hypovolemic', cause: 'Blood/fluid loss', signs: 'Tachycardia, pale, cool, delayed cap refill' },
                { type: 'Cardiogenic', cause: 'Heart pump failure', signs: 'JVD, crackles, chest pain, cyanosis' },
                { type: 'Distributive (Septic)', cause: 'Infection → vasodilation', signs: 'Warm, flushed, high HR, fever' },
                { type: 'Distributive (Anaphylactic)', cause: 'Allergic reaction', signs: 'Urticaria, wheezing, edema, hypotension' },
                { type: 'Distributive (Neurogenic)', cause: 'Spinal cord injury', signs: 'Warm, dry skin BELOW injury, bradycardia' },
                { type: 'Obstructive', cause: 'Physical obstruction', signs: 'JVD, muffled heart sounds, pulsus paradoxus' },
              ].map((row, i) => (
                <tr key={row.type} className={i % 2 === 0 ? 'bg-card' : 'bg-muted/30'}>
                  <td className="px-2 py-1.5 font-semibold">{row.type}</td>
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

export function InfographicGallery() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const filtered = activeCategory === 'All' ? infographics : infographics.filter((ig) => ig.category === activeCategory)

  return (
    <div className="content-transition space-y-4">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2">
        {infographicCategories.map((cat) => (
          <button
            key={cat}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium transition-all',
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

      {/* Gallery grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((ig) => {
          const isExpanded = expandedId === ig.id
          return (
            <Card
              key={ig.id}
              className={cn(
                'cursor-pointer transition-all hover:shadow-md',
                isExpanded && 'sm:col-span-2 lg:col-span-3'
              )}
              onClick={() => setExpandedId(isExpanded ? null : ig.id)}
            >
              <CardHeader className="p-4 pb-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm">{ig.title}</h3>
                  <Badge variant="outline" className="text-[10px]">
                    {ig.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {isExpanded ? (
                  <div className="content-transition">{ig.content}</div>
                ) : (
                  <div className="h-24 overflow-hidden opacity-50 relative">
                    <div className="scale-75 origin-top-left">{ig.content}</div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card" />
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

  return (
    <Tabs
      defaultValue={defaultTab}
      value={activeSubSection || undefined}
      onValueChange={(v) => setActiveSubSection(v)}
      className="content-transition"
    >
      <TabsList className="w-full justify-start mb-4">
        <TabsTrigger value="diagrams" className="text-xs sm:text-sm">Interactive Diagrams</TabsTrigger>
        <TabsTrigger value="infographics" className="text-xs sm:text-sm">Infographic Gallery</TabsTrigger>
      </TabsList>
      <TabsContent value="diagrams">
        <div className="space-y-4">
          {/* Diagram type selector */}
          <div className="flex flex-wrap gap-2">
            {[
              { type: 'body' as DiagramType, label: 'Human Body', icon: <Activity className="w-4 h-4" /> },
              { type: 'heart' as DiagramType, label: 'Heart', icon: <Heart className="w-4 h-4" /> },
              { type: 'airway' as DiagramType, label: 'Airway', icon: <Wind className="w-4 h-4" /> },
            ].map((d) => (
              <button
                key={d.type}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all',
                  diagramType === d.type
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                )}
                onClick={() => setDiagramType(d.type)}
              >
                {d.icon} {d.label}
              </button>
            ))}
          </div>
          <InteractiveDiagram type={diagramType} />
        </div>
      </TabsContent>
      <TabsContent value="infographics">
        <InfographicGallery />
      </TabsContent>
    </Tabs>
  )
}
