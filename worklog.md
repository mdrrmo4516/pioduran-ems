---
Task ID: 1
Agent: Main
Task: Add Competencies menu to Study & Review section with 15 modules

Work Log:
- Read uploaded ReviewerHub.tsx reference file and all existing component files
- Created `/home/z/my-project/src/data/competencies.ts` with 15 EMS NCII competency modules
- Created `/home/z/my-project/src/components/ems/competencies-section.tsx` with Framer Motion animations
- Added "Competencies" tab to Study Section (`study-section.tsx`)
- Added "🏆 Competencies" to sidebar navigation (`sidebar.tsx`)
- Fixed mobile overflow issues across all components (visual-section, roadmap-section, assessment-section, emergency-simulation)
- All lint checks pass, dev server running successfully

Stage Summary:
- 15 competency modules with full content: BLS, CPR/AED, Patient Assessment, Trauma Management, Medical Emergencies, Oxygen Therapy, Airway Management, Bleeding Control, Splinting/Immobilization, Ambulance Operations, Infection Control, Disaster Response, Triage System, EMS Ethics, Vital Signs Monitoring
- Each module includes: reviewer notes, step-by-step procedures, visual illustrations, key points, assessor questions, memorization tips, flashcards (3D flip), mini quizzes
- CompetenciesSection component features: search, category filter, animated grid, 8-tab detail view, 3D flashcard flip, interactive quiz with XP rewards
- Mobile overflow fixed: Equipment Gallery images properly sized, timeline adjusted, quiz/scenario responsive
