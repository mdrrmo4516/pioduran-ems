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
