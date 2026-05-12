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
