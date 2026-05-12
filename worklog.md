---
Task ID: 1
Agent: Main
Task: Remove Bilingual Hover Tooltips and implement TTS across the entire EMS NCII app

Work Log:
- Removed BilingualTooltip usage from header.tsx (title, language toggle)
- Created TTS API route at /api/tts/route.ts using z-ai-web-dev-sdk
- Created useTTS hook at /hooks/use-tts.ts with speak/stop/toggle methods
- Created SpeakerButton and InlineSpeakerButton components at /components/ems/tts-button.tsx
- Added ttsVoice and ttsSpeed fields to AppSettings in store
- Added TTS Voice selection (4 voices: James, Kazi, Tongtong, Xiaochen)
- Added TTS Speed selection (4 speeds: 0.7x, 1.0x, 1.3x, 1.6x)
- Added Test Voice button in settings
- Delegated TTS speaker button integration to 4 parallel subagents:
  - 4-a: Study Section (AcronymsPanel, DefinitionsPanel, DrugReferencePanel)
  - 4-b: Competencies Section (all 7 tabs)
  - 4-c: Roadmap + Assessment Sections
  - 4-d: Emergency Simulation Section
- All subagent tasks completed successfully
- Updated translations for TTS settings description
- Lint passes, dev server compiles without errors

Stage Summary:
- Bilingual Hover Tooltips removed from header
- Full TTS system implemented: API route → hook → speaker buttons in all content sections
- TTS is controlled via Settings toggle, with voice/speed options
- Speaker buttons only appear when TTS is enabled (no visual clutter when disabled)
- All content sections have TTS: competencies, acronyms, definitions, drugs, pre-self exam, scenarios, pre-assessment, roadmap topics, emergency simulations

---
Task ID: 2
Agent: Main
Task: Fix TTS API 400 error - unsupported response_format 'mp3'

Work Log:
- Identified root cause: TTS API route used `response_format: 'mp3'` but the z-ai-web-dev-sdk TTS API does not support 'mp3' format (error 1214: "不支持当前response_format值")
- Changed `response_format` from `'mp3'` to `'wav'` in both single-chunk and multi-chunk code paths
- Updated `Content-Type` header from `'audio/mpeg'` to `'audio/wav'`
- Implemented proper WAV buffer merging with `mergeWavBuffers()` function for multi-chunk TTS:
  - Added `findDataOffset()` to locate PCM data start in WAV buffers (handles non-standard WAV headers)
  - Added `mergeWavBuffers()` to extract PCM data from each WAV, concatenate, and build a new proper WAV header
  - Previous naive `Buffer.concat` produced invalid audio for multi-chunk since each WAV has its own header
- Enhanced useTTS hook with browser SpeechSynthesis fallback:
  - Primary: Backend API TTS (z-ai-web-dev-sdk with WAV format)
  - Fallback: Browser's built-in `window.speechSynthesis` API if backend fails
  - Added `utteranceRef` for browser TTS state management
  - Cleanup handles both Audio elements and SpeechSynthesis utterances
- Lint passes, dev server compiles successfully

Stage Summary:
- TTS API error 1214 fixed by changing response_format from 'mp3' to 'wav'
- Multi-chunk WAV merging now produces valid audio (proper header reconstruction)
- Browser SpeechSynthesis fallback ensures TTS works even if API fails
- Both single-chunk and multi-chunk TTS scenarios supported

---
Task ID: 3
Agent: Main
Task: Transform EMS NCII app into a Progressive Web App (PWA) with offline support and installer

Work Log:
- Created /public/manifest.json with full PWA config (name, short_name, icons, display: standalone, theme_color, background_color)
- Generated 8 PWA icon sizes (72-512px) from pio-duran-ems-logo.png using sharp
- Created /public/sw.js service worker with:
  - Static cache (STATIC_ASSETS) for core files on install
  - Dynamic cache for runtime assets
  - Network-first strategy for navigation requests with offline.html fallback
  - Cache-first strategy for static assets (images, CSS, JS, fonts)
  - Stale-while-revalidate for cached assets (update in background)
  - API requests: network-first with cache fallback
  - Old cache cleanup on activate
- Created /public/offline.html fallback page with branding, logo, and feature list
- Created /src/hooks/use-pwa.ts hook:
  - Service worker registration
  - beforeinstallprompt handling with deferred prompt ref
  - isInstalled detection via display-mode: standalone
  - Online/offline status via useSyncExternalStore
  - handleInstall callback for triggering PWA install
- Created /src/components/ems/start-dialog.tsx:
  - Welcome modal on first launch (replaces old OnboardingWalkthrough)
  - App logo + title + subtitle
  - Language toggle (English/Filipino)
  - Online/offline status indicator
  - "📥 Install EMS NC II App" button (only if installable)
  - Feature preview grid
  - "Get Started" button
- Created /src/components/ems/offline-indicator.tsx:
  - Subtle red banner when offline, auto-hides when back online
  - Dismissible
- Updated /src/app/layout.tsx:
  - Added manifest link, apple-touch-icon, theme-color meta, apple-mobile-web-app meta
  - Added OpenGraph metadata
- Updated /src/app/page.tsx:
  - Replaced OnboardingWalkthrough with StartDialog + OfflineIndicator
- Updated /src/components/ems/settings-section.tsx:
  - Added PWAInstallCard component (3 states: installable/installed/not-supported)
  - Shows install button, offline status, and installation instructions
- Updated /src/data/translations.ts with PWA/offline translation keys
- Lint passes, dev server compiles without errors

Stage Summary:
- Full PWA: manifest.json + service worker + offline support + install prompt
- StartDialog replaces old onboarding with install button, language toggle, offline indicator
- Settings page has PWA Install card with contextual states
- Offline indicator banner appears when disconnected
- Service worker caches all static assets and dynamically caches runtime content
- Offline fallback page with branding and "reconnect" button
