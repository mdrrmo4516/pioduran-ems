export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category:
    | "OSH"
    | "First Aid"
    | "BLS/CPR"
    | "Patient Assessment"
    | "Trauma"
    | "Medical Emergencies"
    | "AMATS"
    | "Legal/Ethical"
    | "Drugs"
    | "TESDA Standards";
}

export const questions: Question[] = [
  // ===== OSH (10 questions) =====
  {
    id: 1,
    question:
      "What is the FIRST action an EMS provider must take before making contact with any patient?",
    options: [
      "Assess the patient's airway",
      "Apply Body Substance Isolation (BSI) precautions",
      "Obtain a SAMPLE history",
      "Check the patient's blood pressure",
    ],
    correctAnswer: 1,
    explanation:
      "BSI (Body Substance Isolation) is always the first action before patient contact. This protects the provider from exposure to bloodborne and airborne pathogens.",
    category: "OSH",
  },
  {
    id: 2,
    question:
      "Under Philippine law, which agency enforces Occupational Safety and Health Standards (OSHS) applicable to EMS workplaces?",
    options: [
      "Department of Health (DOH)",
      "Technical Education and Skills Development Authority (TESDA)",
      "Department of Labor and Employment (DOLE)",
      "Bureau of Fire Protection (BFP)",
    ],
    correctAnswer: 2,
    explanation:
      "DOLE is the agency that enforces OSHS in all workplaces, including EMS agencies. RA 11058 strengthens OSH compliance and imposes penalties on non-compliant employers.",
    category: "OSH",
  },
  {
    id: 3,
    question:
      "Which type of PPE is most critical when treating a patient suspected of having pulmonary tuberculosis in the Philippines?",
    options: [
      "Surgical mask",
      "Face shield",
      "N95 respirator",
      "Gown",
    ],
    correctAnswer: 2,
    explanation:
      "TB is an airborne disease, and surgical masks do not filter out the small airborne droplet nuclei. An N95 respirator is required for protection against airborne pathogens like TB.",
    category: "OSH",
  },
  {
    id: 4,
    question:
      "Republic Act No. 11058 is significant for EMS providers because it:",
    options: [
      "Mandates BLS training in schools",
      "Strengthens compliance with OSH standards and employer obligations",
      "Establishes the 911 emergency hotline",
      "Creates the TESDA NCII certification",
    ],
    correctAnswer: 1,
    explanation:
      "RA 11058, the OSH Law, strengthens compliance with OSH standards, requires employers to provide safe working conditions including PPE, training, and post-exposure protocols.",
    category: "OSH",
  },
  {
    id: 5,
    question:
      "What is the correct sequence for removing (doffing) PPE after patient contact?",
    options: [
      "Gloves → Gown → Eye protection → Mask",
      "Mask → Gloves → Gown → Eye protection",
      "Gloves → Eye protection → Gown → Mask",
      "Gown → Gloves → Mask → Eye protection",
    ],
    correctAnswer: 0,
    explanation:
      "The correct doffing sequence removes the most contaminated items first: gloves (most contaminated), then gown, then eye protection, and finally the mask last to protect the mucous membranes of the nose and mouth until the end.",
    category: "OSH",
  },
  {
    id: 6,
    question:
      "Standard Precautions require that EMS providers treat which of the following as potentially infectious?",
    options: [
      "Only blood",
      "Only visible body fluids",
      "All blood and body fluids",
      "Only fluids from patients with known infections",
    ],
    correctAnswer: 2,
    explanation:
      "Standard Precautions require treating ALL blood and body fluids as potentially infectious, regardless of the patient's known infection status. This approach eliminates the risk of unknown infections.",
    category: "OSH",
  },
  {
    id: 7,
    question:
      "Which vaccination is specifically mandated as a critical occupational health requirement for EMS providers in the Philippines?",
    options: [
      "Influenza vaccine",
      "Hepatitis B vaccine",
      "Tetanus vaccine",
      "COVID-19 vaccine",
    ],
    correctAnswer: 1,
    explanation:
      "Hepatitis B vaccination is a critical requirement for EMS providers due to the occupational risk of exposure to bloodborne pathogens. Employers must provide this vaccination under OSH standards.",
    category: "OSH",
  },
  {
    id: 8,
    question:
      "Critical Incident Stress Management (CISM) is designed to address which occupational health concern in EMS?",
    options: [
      "Physical injuries from patient handling",
      "Chemical exposure from HAZMAT incidents",
      "Psychological stress from traumatic events",
      "Hearing loss from siren exposure",
    ],
    correctAnswer: 2,
    explanation:
      "CISM is a comprehensive system designed to manage psychological stress in emergency responders after exposure to traumatic events, including debriefing and counseling services.",
    category: "OSH",
  },
  {
    id: 9,
    question:
      "After a needlestick injury involving a patient with unknown infection status, the EMS provider should FIRST:",
    options: [
      "Complete the PCR documentation",
      "Wash the wound with soap and water",
      "Report to the medical director only",
      "Continue patient care without interruption",
    ],
    correctAnswer: 1,
    explanation:
      "Immediate first aid for a needlestick injury includes washing the wound with soap and water, then reporting the exposure to the supervisor and seeking medical evaluation for post-exposure prophylaxis.",
    category: "OSH",
  },
  {
    id: 10,
    question:
      "Which of the following is NOT a component of Body Substance Isolation (BSI)?",
    options: [
      "Wearing gloves before patient contact",
      "Using eye protection when splash exposure is possible",
      "Administering antibiotics before patient contact",
      "Performing hand hygiene after removing gloves",
    ],
    correctAnswer: 2,
    explanation:
      "BSI involves the use of physical barriers (PPE) and hygiene practices. Antibiotic administration is not part of BSI—it is a medical intervention, not a preventive barrier.",
    category: "OSH",
  },

  // ===== First Aid (12 questions) =====
  {
    id: 11,
    question:
      "What are the three priorities of first aid in correct order?",
    options: [
      "Promote recovery → Prevent further harm → Preserve life",
      "Preserve life → Prevent further harm → Promote recovery",
      "Prevent further harm → Preserve life → Promote recovery",
      "Preserve life → Promote recovery → Prevent further harm",
    ],
    correctAnswer: 1,
    explanation:
      "The three priorities of first aid are: 1) Preserve life, 2) Prevent further harm, 3) Promote recovery. Life-saving interventions always take priority.",
    category: "First Aid",
  },
  {
    id: 12,
    question:
      "For a patient with severe external bleeding from an extremity, which intervention should be applied FIRST?",
    options: [
      "Apply a tourniquet immediately",
      "Apply direct pressure to the wound",
      "Elevate the extremity above the heart",
      "Apply a pressure point",
    ],
    correctAnswer: 1,
    explanation:
      "Direct pressure is the first and most effective intervention for controlling external hemorrhage. Tourniquets are used when direct pressure fails to control life-threatening bleeding.",
    category: "First Aid",
  },
  {
    id: 13,
    question:
      "When applying a tourniquet for life-threatening extremity hemorrhage, the correct placement is:",
    options: [
      "Directly over the wound",
      "2-3 inches above the wound, over the clothing if necessary",
      "2-3 inches below the wound",
      "At the nearest joint above the wound",
    ],
    correctAnswer: 1,
    explanation:
      "A tourniquet should be placed 2-3 inches above the wound (proximal to the injury), not over the wound itself or at a joint. It can be applied over clothing if necessary for speed.",
    category: "First Aid",
  },
  {
    id: 14,
    question:
      "The correct first aid for a thermal burn is to:",
    options: [
      "Apply ice directly to the burn",
      "Apply butter or oil to the burn",
      "Cool the burn with clean running water for 10-20 minutes",
      "Break any blisters that have formed",
    ],
    correctAnswer: 2,
    explanation:
      "Cooling with clean running water for 10-20 minutes is the correct first aid. Never use ice (causes tissue damage), butter/oil (traps heat), or break blisters (increases infection risk).",
    category: "First Aid",
  },
  {
    id: 15,
    question:
      "When splinting a suspected fracture, which principle must be followed?",
    options: [
      "Immobilize only the bone above the fracture site",
      "Immobilize the joints above and below the fracture site",
      "Immobilize only the joint below the fracture site",
      "Apply the splint only after reducing the fracture",
    ],
    correctAnswer: 1,
    explanation:
      "The principle of splinting requires immobilizing the joints above and below the fracture site to prevent movement at the injury. Never attempt to reduce a fracture in the field.",
    category: "First Aid",
  },
  {
    id: 16,
    question:
      "Before and after applying a splint, the EMS provider must check:",
    options: [
      "Only the patient's pain level",
      "Only the skin color at the injury site",
      "Distal pulses, sensation, and motor function (PSM)",
      "The patient's blood pressure only",
    ],
    correctAnswer: 2,
    explanation:
      "Checking distal PSM (Pulses, Sensation, Motor function) before and after splinting ensures that the splint does not compromise circulation or nerve function distal to the injury.",
    category: "First Aid",
  },
  {
    id: 17,
    question:
      "The 'Platinum 10 Minutes' concept emphasizes that:",
    options: [
      "Transport must be completed within 10 minutes",
      "Critical interventions must be performed within the first 10 minutes on scene",
      "The patient must be assessed within 10 minutes of dispatch",
      "A tourniquet can only remain in place for 10 minutes",
    ],
    correctAnswer: 1,
    explanation:
      "The Platinum 10 Minutes refers to the critical first 10 minutes on scene during which life-saving interventions (airway, breathing, hemorrhage control) must be initiated.",
    category: "First Aid",
  },
  {
    id: 18,
    question:
      "For a chemical burn, the first priority is to:",
    options: [
      "Apply a sterile dressing immediately",
      "Remove the patient from the source and irrigate with copious amounts of water",
      "Apply a neutralizing agent to the chemical",
      "Apply a topical antibiotic ointment",
    ],
    correctAnswer: 1,
    explanation:
      "For chemical burns, the priority is to remove the chemical from the skin by copious irrigation with water. Never apply neutralizing agents as they can cause exothermic reactions that worsen the burn.",
    category: "First Aid",
  },
  {
    id: 19,
    question:
      "The 'Rule of Nines' is used to estimate:",
    options: [
      "The number of fractures in a patient",
      "The total body surface area (TBSA) affected by burns",
      "The number of rescue breaths needed",
      "The number of rescue personnel required",
    ],
    correctAnswer: 1,
    explanation:
      "The Rule of Nines assigns percentages to body regions to estimate the Total Body Surface Area (TBSA) affected by burns. This guides fluid resuscitation and transport decisions.",
    category: "First Aid",
  },
  {
    id: 20,
    question:
      "In managing an impaled object in a wound, the EMS provider should:",
    options: [
      "Remove the object immediately to control bleeding",
      "Stabilize the object in place and control bleeding around it",
      "Cut the object short and then remove it",
      "Apply a tourniquet proximal to the object",
    ],
    correctAnswer: 1,
    explanation:
      "Impaled objects should NEVER be removed in the field as they may be tamponading bleeding. Stabilize the object in place, control bleeding around it, and transport for surgical removal.",
    category: "First Aid",
  },
  {
    id: 21,
    question:
      "Which position should a pregnant trauma patient in her third trimester be placed in during transport?",
    options: [
      "Supine position",
      "Prone position",
      "Left lateral recumbent position or supine with right hip elevated",
      "Trendelenburg position",
    ],
    correctAnswer: 2,
    explanation:
      "A pregnant patient in the third trimester should be positioned with the right hip elevated or in left lateral recumbent to prevent supine hypotensive syndrome caused by the uterus compressing the inferior vena cava.",
    category: "First Aid",
  },
  {
    id: 22,
    question:
      "When managing a patient with a suspected spinal injury, the term 'spinal motion restriction' (SMR) is preferred over 'spinal immobilization' because:",
    options: [
      "Complete immobilization is always achieved with a backboard",
      "SMR acknowledges that complete immobilization is not possible and focuses on minimizing movement",
      "Spinal injuries are rare and do not require immobilization",
      "Backboards are no longer used in any circumstances",
    ],
    correctAnswer: 1,
    explanation:
      "SMR acknowledges that complete immobilization is practically impossible and focuses on minimizing spinal movement using cervical collars, padding, careful handling, and vacuum mattresses instead of rigid long boards when appropriate.",
    category: "First Aid",
  },

  // ===== BLS/CPR (12 questions) =====
  {
    id: 23,
    question:
      "What is the correct compression-to-ventilation ratio for adult CPR with a single rescuer?",
    options: ["15:2", "30:2", "30:1", "50:2"],
    correctAnswer: 1,
    explanation:
      "The AHA recommended compression-to-ventilation ratio for single-rescuer adult CPR is 30:2 (30 compressions followed by 2 rescue breaths).",
    category: "BLS/CPR",
  },
  {
    id: 24,
    question:
      "The correct rate of chest compressions during adult CPR is:",
    options: [
      "60-80 compressions per minute",
      "80-100 compressions per minute",
      "100-120 compressions per minute",
      "120-140 compressions per minute",
    ],
    correctAnswer: 2,
    explanation:
      "The AHA recommends a compression rate of 100-120 per minute for adult CPR. Rates below 100 are too slow; rates above 120 reduce cardiac filling.",
    category: "BLS/CPR",
  },
  {
    id: 25,
    question:
      "The correct depth of chest compressions for an adult patient is:",
    options: [
      "At least 1 inch",
      "At least 2 inches (5 cm)",
      "At least 3 inches (7.5 cm)",
      "At least 4 inches (10 cm)",
    ],
    correctAnswer: 1,
    explanation:
      "For adult CPR, compress the chest at least 2 inches (5 cm) but avoid exceeding 2.4 inches (6 cm). Allow full chest recoil between compressions.",
    category: "BLS/CPR",
  },
  {
    id: 26,
    question:
      "When using an AED on an adult patient, after the device analyzes and advises a shock, the next step is to:",
    options: [
      "Continue compressions while the shock is delivered",
      "Ensure no one is touching the patient, then press the shock button",
      "Check for a pulse before delivering the shock",
      "Administer rescue breaths before the shock",
    ],
    correctAnswer: 1,
    explanation:
      "Before delivering a shock, the operator must ensure no one is touching the patient ('Clear!'). Never touch the patient during shock delivery. Pulse checks are not performed between analysis and shock delivery.",
    category: "BLS/CPR",
  },
  {
    id: 27,
    question:
      "After delivering a shock with an AED, the EMS provider should immediately:",
    options: [
      "Check for a pulse",
      "Resume chest compressions immediately",
      "Wait for the AED to reanalyze",
      "Provide 2 rescue breaths",
    ],
    correctAnswer: 1,
    explanation:
      "After a shock, resume chest compressions immediately without checking for a pulse. The AHA chain emphasizes minimizing interruptions to compressions. Perform CPR for 2 minutes before the next AED analysis.",
    category: "BLS/CPR",
  },
  {
    id: 28,
    question:
      "For infant CPR (under 1 year), the correct technique for chest compressions is:",
    options: [
      "Heel of one hand",
      "Two hands (heel of both hands)",
      "Two fingers in the center of the chest",
      "One hand on the sternum",
    ],
    correctAnswer: 2,
    explanation:
      "For infant CPR, use two fingers placed in the center of the chest (just below the nipple line) to deliver compressions. Compression depth should be about 1.5 inches (4 cm).",
    category: "BLS/CPR",
  },
  {
    id: 29,
    question:
      "A patient found unresponsive with occasional gasping respirations and no pulse. The EMS provider should:",
    options: [
      "Monitor the gasping respirations—they indicate adequate breathing",
      "Begin CPR immediately—agonal breathing is not effective ventilation",
      "Provide supplemental oxygen via non-rebreather mask",
      "Wait 1 minute to see if breathing improves",
    ],
    correctAnswer: 1,
    explanation:
      "Agonal gasping is not effective breathing—it is a sign of cardiac arrest. The provider must begin CPR immediately and not delay for gasping respirations.",
    category: "BLS/CPR",
  },
  {
    id: 30,
    question:
      "During two-rescuer adult CPR, the compression-to-ventilation ratio is:",
    options: ["30:2", "15:2", "30:1", "15:1"],
    correctAnswer: 0,
    explanation:
      "For adult CPR with two rescuers, the ratio remains 30:2. The 15:2 ratio is used for pediatric (child and infant) two-rescuer CPR.",
    category: "BLS/CPR",
  },
  {
    id: 31,
    question:
      "AED pad placement on an adult patient should be:",
    options: [
      "Both pads on the front of the chest",
      "One pad on the upper right chest, one on the lower left side of the chest",
      "One pad on the upper left chest, one on the lower right side",
      "Both pads on the patient's back",
    ],
    correctAnswer: 1,
    explanation:
      "Standard AED pad placement is: one pad on the upper right chest (below the right clavicle) and one on the lower left side (below the left nipple, lateral to the heart).",
    category: "BLS/CPR",
  },
  {
    id: 32,
    question:
      "How often should rescuers switch positions during CPR to prevent fatigue?",
    options: [
      "Every 1 minute",
      "Every 2 minutes (after every 5 cycles of 30:2)",
      "Every 5 minutes",
      "Only when the compressor feels tired",
    ],
    correctAnswer: 1,
    explanation:
      "Rescuers should switch positions every 2 minutes (approximately 5 cycles of 30:2) to prevent compressor fatigue and maintain compression quality. Switch should take less than 5 seconds.",
    category: "BLS/CPR",
  },
  {
    id: 33,
    question:
      "When performing CPR on a patient with a suspected cervical spine injury, the provider should:",
    options: [
      "Skip rescue breaths to avoid moving the neck",
      "Use the jaw-thrust maneuver to open the airway without extending the neck",
      "Use the head-tilt/chin-lift maneuver as in standard CPR",
      "Delay CPR until a cervical collar is applied",
    ],
    correctAnswer: 1,
    explanation:
      "For patients with suspected spinal injury, the jaw-thrust maneuver (without head extension) should be used to open the airway. If the jaw thrust does not open the airway, the head-tilt/chin-lift may be used because airway patency takes priority.",
    category: "BLS/CPR",
  },
  {
    id: 34,
    question:
      "According to the AHA, survival from cardiac arrest decreases by approximately what percentage for every minute defibrillation is delayed?",
    options: ["3-5%", "7-10%", "15-20%", "25-30%"],
    correctAnswer: 1,
    explanation:
      "Survival from VF cardiac arrest decreases by approximately 7-10% for every minute that defibrillation is delayed. This underscores the critical importance of early AED application.",
    category: "BLS/CPR",
  },

  // ===== Patient Assessment (12 questions) =====
  {
    id: 35,
    question:
      "The correct order of the primary survey (initial assessment) is:",
    options: [
      "Airway, Breathing, Circulation, Disability, Exposure",
      "Breathing, Airway, Circulation, Disability, Exposure",
      "Circulation, Airway, Breathing, Disability, Exposure",
      "Airway, Circulation, Breathing, Disability, Exposure",
    ],
    correctAnswer: 0,
    explanation:
      "The ABCDE approach is: Airway (with C-spine protection), Breathing, Circulation, Disability, Exposure. Each step must be assessed and treated before moving to the next.",
    category: "Patient Assessment",
  },
  {
    id: 36,
    question:
      "The SAMPLE mnemonic stands for:",
    options: [
      "Signs/Symptoms, Allergies, Medications, Past history, Last oral intake, Events",
      "Skin, Airway, Movement, Pain, Level of consciousness, Eyes",
      "Size, Appearance, Motion, Pain, Location, Extension",
      "System, Assessment, Management, Plan, Lab, Evaluation",
    ],
    correctAnswer: 0,
    explanation:
      "SAMPLE is the standard history-taking mnemonic: Signs/Symptoms, Allergies, Medications, Past medical history, Last oral intake, Events leading to illness/injury.",
    category: "Patient Assessment",
  },
  {
    id: 37,
    question:
      "A patient is awake, converses normally, and knows who they are, where they are, the current time, and what happened. Their AVPU status is:",
    options: ["Verbal", "Pain", "Unresponsive", "Alert"],
    correctAnswer: 3,
    explanation:
      "A patient who is awake and appropriately responsive is classified as Alert (A) on the AVPU scale. This is the highest level on the scale.",
    category: "Patient Assessment",
  },
  {
    id: 38,
    question:
      "A patient has a Glasgow Coma Scale score of: Eye opening = 2 (to pain), Verbal = 3 (inappropriate words), Motor = 4 (withdrawal). The total GCS is:",
    options: ["7", "8", "9", "10"],
    correctAnswer: 2,
    explanation:
      "GCS = Eye opening (2) + Verbal (3) + Motor (4) = 9. A GCS of 9 indicates moderate head injury. GCS ≤ 8 generally indicates a need for airway protection.",
    category: "Patient Assessment",
  },
  {
    id: 39,
    question:
      "The OPQRST mnemonic is used to assess:",
    options: [
      "A patient's level of consciousness",
      "The mechanism of injury",
      "Pain characteristics",
      "Vital sign trends",
    ],
    correctAnswer: 2,
    explanation:
      "OPQRST is a systematic pain assessment tool: Onset, Provocation/Palliation, Quality, Radiation, Severity, Time. It is used during the secondary survey to characterize pain.",
    category: "Patient Assessment",
  },
  {
    id: 40,
    question:
      "During a head-to-toe examination of a trauma patient, the DCAP-BTLS mnemonic reminds the provider to look and feel for:",
    options: [
      "Deformities, Contusions, Abrasions, Punctures, Burns, Tenderness, Lacerations, Swelling",
      "Depth, Color, Area, Pain, Bleeding, Temperature, Tension, Size",
      "Damage, Circulation, Airway, Pain, Bleeding, Tone, Loss, Shock",
      "Deformity, Circulation, Assessment, Pulse, Bleeding, Tone, Laceration, Sensation",
    ],
    correctAnswer: 0,
    explanation:
      "DCAP-BTLS is a physical examination mnemonic for trauma: Deformities, Contusions, Abrasions, Punctures/Penetrations, Burns, Tenderness, Lacerations, Swelling.",
    category: "Patient Assessment",
  },
  {
    id: 41,
    question:
      "When should the secondary survey be performed?",
    options: [
      "Before the primary survey",
      "Simultaneously with the primary survey",
      "Only after all life threats in the primary survey have been addressed",
      "Only during transport",
    ],
    correctAnswer: 2,
    explanation:
      "The secondary survey is performed ONLY after the primary survey is complete and all immediate life threats have been identified and treated. Performing it before addressing life threats can delay critical interventions.",
    category: "Patient Assessment",
  },
  {
    id: 42,
    question:
      "A normal SpO2 reading for a healthy adult at sea level is:",
    options: [
      "80-85%",
      "85-90%",
      "90-94%",
      "95-100%",
    ],
    correctAnswer: 3,
    explanation:
      "Normal SpO2 for a healthy adult at sea level is 95-100%. Values below 94% may indicate hypoxemia and warrant supplemental oxygen. Values below 90% indicate significant hypoxemia.",
    category: "Patient Assessment",
  },
  {
    id: 43,
    question:
      "The Pediatric Assessment Triangle (PAT) evaluates which three components?",
    options: [
      "Pulse, Airway, Temperature",
      "Appearance, Work of Breathing, Circulation to Skin",
      "Alertness, Breathing Rate, Capillary Refill",
      "Appearance, Pain, Tone",
    ],
    correctAnswer: 1,
    explanation:
      "The PAT is an across-the-room assessment: Appearance (tone, interactiveness, consolability), Work of Breathing (abnormal positioning, retractions), and Circulation to Skin (pallor, mottling, cyanosis).",
    category: "Patient Assessment",
  },
  {
    id: 44,
    question:
      "For a trauma patient, what must be done during the primary survey's Airway assessment that is NOT required for a medical patient?",
    options: [
      "Insert an OPA",
      "Provide supplemental oxygen",
      "Ensure cervical spine protection",
      "Listen for breath sounds",
    ],
    correctAnswer: 2,
    explanation:
      "For trauma patients, the airway must be opened while maintaining cervical spine protection (manual stabilization or jaw thrust). This is not required for medical patients without trauma mechanisms.",
    category: "Patient Assessment",
  },
  {
    id: 45,
    question:
      "A patient whose baseline blood pressure is 160/100 presents with a current BP of 110/70 after trauma. This reading most likely indicates:",
    options: [
      "Normal blood pressure",
      "Relative hypotension suggesting possible hemorrhagic shock",
      "Hypertensive crisis",
      "Improving perfusion",
    ],
    correctAnswer: 1,
    explanation:
      "In the context of trauma, a significant drop from baseline BP (50 mmHg systolic decrease) indicates relative hypotension and may be an early sign of hemorrhagic shock, even if the absolute value appears 'normal.'",
    category: "Patient Assessment",
  },
  {
    id: 46,
    question:
      "When obtaining a blood pressure by auscultation, the systolic pressure is recorded when:",
    options: [
      "The cuff is fully inflated",
      "The first Korotkoff sound is heard",
      "The Korotkoff sounds become muffled",
      "The Korotkoff sounds disappear completely",
    ],
    correctAnswer: 1,
    explanation:
      "The systolic pressure is recorded at the point where the first Korotkoff sound is heard as the cuff is deflated. The diastolic pressure is recorded when the sounds disappear.",
    category: "Patient Assessment",
  },

  // ===== Trauma (10 questions) =====
  {
    id: 47,
    question:
      "A patient with a flail chest presents with:",
    options: [
      "A single rib fracture with severe pain",
      "Two or more ribs fractured in two or more places, creating a free-floating segment",
      "A fractured sternum only",
      "Bilateral clavicle fractures",
    ],
    correctAnswer: 1,
    explanation:
      "A flail chest occurs when two or more ribs are fractured in two or more places, creating a free-floating segment that moves paradoxically during respiration. It indicates significant blunt force trauma.",
    category: "Trauma",
  },
  {
    id: 48,
    question:
      "The most common cause of preventable death from trauma is:",
    options: [
      "Tension pneumothorax",
      "Uncontrolled external hemorrhage",
      "Spinal cord injury",
      "Head injury",
    ],
    correctAnswer: 1,
    explanation:
      "Uncontrolled external hemorrhage is the most common cause of preventable trauma death. Early recognition and control of bleeding (direct pressure, tourniquet) is critical.",
    category: "Trauma",
  },
  {
    id: 49,
    question:
      "Signs of a tension pneumothorax include all of the following EXCEPT:",
    options: [
      "Absent breath sounds on the affected side",
      "Jugular vein distension (JVD)",
      "Tracheal deviation toward the affected side",
      "Hypotension",
    ],
    correctAnswer: 2,
    explanation:
      "In tension pneumothorax, the trachea deviates AWAY from the affected side (not toward it) due to the increasing pressure pushing the mediastinum away. JVD, absent breath sounds, and hypotension are all present.",
    category: "Trauma",
  },
  {
    id: 50,
    question:
      "A patient with an open (sucking) chest wound should be managed by:",
    options: [
      "Leaving the wound open to allow air to escape",
      "Applying an occlusive dressing sealed on three sides (vented chest seal)",
      "Applying an occlusive dressing sealed on all four sides",
      "Packing the wound with gauze",
    ],
    correctAnswer: 1,
    explanation:
      "An occlusive dressing sealed on three sides (or a commercial vented chest seal) allows air to escape during exhalation while preventing air from entering during inhalation, preventing tension pneumothorax.",
    category: "Trauma",
  },
  {
    id: 51,
    question:
      "Which of the following mechanisms of injury has the highest likelihood of causing cervical spine injury?",
    options: [
      "Fall from standing height",
      "Frontal impact motor vehicle collision at 30 km/h",
      "Diving injury into shallow water",
      "Lateral impact motor vehicle collision at 20 km/h",
    ],
    correctAnswer: 2,
    explanation:
      "Diving into shallow water involves axial loading of the cervical spine with significant force, making it one of the highest-risk mechanisms for cervical spine injury.",
    category: "Trauma",
  },
  {
    id: 52,
    question:
      "In the assessment of a trauma patient, 'paradoxical motion' refers to:",
    options: [
      "Chest wall movement opposite to normal breathing pattern",
      "Unequal pupil size",
      "Blood pressure that increases with blood loss",
      "Improved mental status with worsening injury",
    ],
    correctAnswer: 0,
    explanation:
      "Paradoxical motion occurs with flail chest—the injured segment moves inward during inspiration (when it should move outward) and outward during expiration (when it should move inward).",
    category: "Trauma",
  },
  {
    id: 53,
    question:
      "The correct management for a patient with a suspected abdominal evisceration is to:",
    options: [
      "Push the organs back into the abdomen",
      "Cover the exposed organs with a moist sterile dressing, then an occlusive dressing",
      "Irrigate the organs with antiseptic solution",
      "Apply direct pressure over the exposed organs",
    ],
    correctAnswer: 1,
    explanation:
      "Eviscerated organs should be covered with a moist sterile dressing (to prevent drying) and then an occlusive dressing (to prevent contamination). Never push organs back into the abdomen or apply direct pressure.",
    category: "Trauma",
  },
  {
    id: 54,
    question:
      "Cushing's Triad (hypertension, bradycardia, and irregular respirations) is a sign of:",
    options: [
      "Hypovolemic shock",
      "Spinal shock",
      "Increased intracranial pressure (ICP)",
      "Cardiac tamponade",
    ],
    correctAnswer: 2,
    explanation:
      "Cushing's Triad (hypertension, bradycardia, irregular breathing) is a late and ominous sign of increased intracranial pressure, indicating brain herniation is imminent.",
    category: "Trauma",
  },
  {
    id: 55,
    question:
      "Neurogenic shock is characterized by:",
    options: [
      "Tachycardia and hypertension",
      "Bradycardia and hypotension with warm, dry skin",
      "Tachycardia and hypotension with cool, clammy skin",
      "Hypertension and tachycardia",
    ],
    correctAnswer: 1,
    explanation:
      "Neurogenic shock results from loss of sympathetic tone due to spinal cord injury above T6, causing vasodilation (hypotension), warm/dry skin, and bradycardia (unopposed parasympathetic activity).",
    category: "Trauma",
  },
  {
    id: 56,
    question:
      "A patient with a crush injury who has been trapped for an extended period is at risk for:",
    options: [
      "Only local tissue damage",
      "Crush syndrome with rhabdomyolysis, hyperkalemia, and renal failure",
      "Only fractures at the injury site",
      "Hypothermia only",
    ],
    correctAnswer: 1,
    explanation:
      "Crush syndrome occurs when prolonged compression releases myoglobin and potassium from damaged muscles into the bloodstream upon release, causing rhabdomyolysis, hyperkalemia (cardiac arrhythmias), and acute renal failure.",
    category: "Trauma",
  },

  // ===== Medical Emergencies (12 questions) =====
  {
    id: 57,
    question:
      "The FAST assessment is used to evaluate a patient for:",
    options: [
      "Cardiac arrest",
      "Stroke",
      "Anaphylaxis",
      "Diabetic emergency",
    ],
    correctAnswer: 1,
    explanation:
      "FAST stands for Face (droop), Arms (drift), Speech (slurred/abnormal), Time (critical for treatment). It is a rapid stroke recognition tool emphasizing the time-dependent nature of treatment.",
    category: "Medical Emergencies",
  },
  {
    id: 58,
    question:
      "A patient in anaphylaxis should receive which medication FIRST?",
    options: [
      "Diphenhydramine (Benadryl)",
      "Epinephrine",
      "Albuterol",
      "Corticosteroids",
    ],
    correctAnswer: 1,
    explanation:
      "Epinephrine is the FIRST-LINE treatment for anaphylaxis. It reverses vasodilation (raises BP), bronchoconstriction (opens airways), and angioedema. Antihistamines are adjuncts, not first-line.",
    category: "Medical Emergencies",
  },
  {
    id: 59,
    question:
      "A conscious diabetic patient with blood glucose of 42 mg/dL should receive:",
    options: [
      "Insulin",
      "Oral glucose if able to swallow safely",
      "Glucagon IM immediately",
      "IV dextrose as the first choice",
    ],
    correctAnswer: 1,
    explanation:
      "For a conscious hypoglycemic patient who can swallow safely, oral glucose is the first treatment. Glucagon and IV dextrose are reserved for unconscious patients or those unable to swallow.",
    category: "Medical Emergencies",
  },
  {
    id: 60,
    question:
      "The difference between angina pectoris and myocardial infarction is that:",
    options: [
      "Angina involves permanent heart muscle damage",
      "MI produces chest pain; angina does not",
      "Angina is typically relieved by rest or nitroglycerin; MI is not",
      "Angina requires hospitalization; MI does not",
    ],
    correctAnswer: 2,
    explanation:
      "Angina is temporary ischemia relieved by rest or nitroglycerin, while MI involves permanent muscle damage and the pain is not relieved by rest or nitroglycerin.",
    category: "Medical Emergencies",
  },
  {
    id: 61,
    question:
      "A patient with a severe allergic reaction who develops stridor, facial swelling, and difficulty breathing is experiencing:",
    options: [
      "A mild allergic reaction",
      "Anaphylaxis with upper airway compromise",
      "An asthma attack",
      "A panic attack",
    ],
    correctAnswer: 1,
    explanation:
      "Stridor (upper airway obstruction), facial swelling (angioedema), and difficulty breathing indicate anaphylaxis with life-threatening upper airway compromise requiring immediate epinephrine.",
    category: "Medical Emergencies",
  },
  {
    id: 62,
    question:
      "A patient presents with sudden severe headache described as 'the worst headache of my life,' neck stiffness, and photophobia. This presentation is most consistent with:",
    options: [
      "Migraine headache",
      "Tension headache",
      "Subarachnoid hemorrhage",
      "Sinus headache",
    ],
    correctAnswer: 2,
    explanation:
      "A sudden, severe 'thunderclap' headache described as the worst ever, with neck stiffness and photophobia, is the classic presentation of subarachnoid hemorrhage—a life-threatening emergency.",
    category: "Medical Emergencies",
  },
  {
    id: 63,
    question:
      "In managing a patient with suspected acute coronary syndrome, which of the following is NOT a standard prehospital intervention?",
    options: [
      "Administer aspirin 324 mg chewed",
      "Administer the patient's prescribed nitroglycerin if BP allows",
      "Administer a beta-blocker",
      "Provide supplemental oxygen if SpO2 < 94%",
    ],
    correctAnswer: 2,
    explanation:
      "Beta-blockers are not a standard prehospital BLS intervention for ACS. They may be administered in the hospital setting under physician direction. BLS interventions include aspirin, nitroglycerin (if prescribed and BP allows), and oxygen if hypoxic.",
    category: "Medical Emergencies",
  },
  {
    id: 64,
    question:
      "A patient with diabetic ketoacidosis (DKA) typically presents with:",
    options: [
      "Hypoglycemia, slow breathing, and warm dry skin",
      "Hyperglycemia, Kussmaul respirations, and fruity breath odor",
      "Normal blood glucose, normal breathing, and normal skin",
      "Hypoglycemia, rapid shallow breathing, and pale skin",
    ],
    correctAnswer: 1,
    explanation:
      "DKA presents with hyperglycemia, Kussmaul respirations (deep, rapid breathing to blow off CO2 and compensate for metabolic acidosis), and fruity breath odor (acetone from ketone production).",
    category: "Medical Emergencies",
  },
  {
    id: 65,
    question:
      "A patient with a seizure that lasts longer than 5 minutes or repeated seizures without regaining consciousness is in:",
    options: [
      "A simple partial seizure",
      "An absence seizure",
      "Status epilepticus",
      "A febrile seizure",
    ],
    correctAnswer: 2,
    explanation:
      "Status epilepticus is a life-threatening emergency defined as a seizure lasting more than 5 minutes or repeated seizures without return to consciousness between episodes.",
    category: "Medical Emergencies",
  },
  {
    id: 66,
    question:
      "The most common cause of cardiac arrest in adults is:",
    options: [
      "Respiratory failure",
      "Ventricular fibrillation due to coronary artery disease",
      "Trauma",
      "Drug overdose",
    ],
    correctAnswer: 1,
    explanation:
      "Ventricular fibrillation (VF) due to coronary artery disease is the most common initial rhythm in adult cardiac arrest. This is why early defibrillation is critical in the Chain of Survival.",
    category: "Medical Emergencies",
  },
  {
    id: 67,
    question:
      "A patient with a history of COPD who is receiving supplemental oxygen should be monitored for:",
    options: [
      "Hyperventilation syndrome",
      "Carbon dioxide retention leading to respiratory depression",
      "Increased oxygen demand",
      "Bronchospasm",
    ],
    correctAnswer: 1,
    explanation:
      "Some COPD patients rely on hypoxic drive for breathing stimulation. High-concentration oxygen can suppress this drive, leading to CO2 retention and respiratory depression. Target SpO2 88-92% in known COPD.",
    category: "Medical Emergencies",
  },
  {
    id: 68,
    question:
      "Which of the following is a sign of right ventricular failure (cor pulmonale)?",
    options: [
      "Crackles in the lung bases",
      "Jugular venous distension and peripheral edema",
      "Pulmonary edema",
      "Pink frothy sputum",
    ],
    correctAnswer: 1,
    explanation:
      "Right ventricular failure causes systemic venous congestion, leading to JVD and peripheral edema. Crackles, pulmonary edema, and pink frothy sputum are signs of LEFT ventricular failure.",
    category: "Medical Emergencies",
  },

  // ===== AMATS (10 questions) =====
  {
    id: 69,
    question:
      "AMATS stands for:",
    options: [
      "Advanced Medical Assessment and Transport System",
      "Ambulance Medical Assistance and Transfer System",
      "Automated Medical Alert and Tracking System",
      "Area Medical Assistance and Triage System",
    ],
    correctAnswer: 1,
    explanation:
      "AMATS stands for Ambulance Medical Assistance and Transfer System, the Philippine national framework for coordinating emergency ambulance dispatch and inter-facility transfers.",
    category: "AMATS",
  },
  {
    id: 70,
    question:
      "In the AMATS priority system, Priority 1 (Emergent) response involves:",
    options: [
      "Non-urgent scheduled transfers",
      "Life-threatening conditions requiring immediate response with lights and sirens",
      "Serious but not immediately life-threatening conditions",
      "Medical standby at public events",
    ],
    correctAnswer: 1,
    explanation:
      "Priority 1 (Emergent) is for life-threatening conditions requiring immediate response using lights and sirens. Priority 2 is for urgent but not immediately life-threatening situations. Priority 3 is non-emergent.",
    category: "AMATS",
  },
  {
    id: 71,
    question:
      "Which agency does AMATS coordinate with during large-scale disaster responses in the Philippines?",
    options: [
      "Department of Education (DepEd)",
      "National Disaster Risk Reduction and Management Council (NDRRMC)",
      "Department of Tourism (DOT)",
      "Commission on Elections (COMELEC)",
    ],
    correctAnswer: 1,
    explanation:
      "AMATS integrates with the NDRRMC during disaster responses, coordinating multi-agency EMS resources for large-scale emergencies and mass casualty incidents.",
    category: "AMATS",
  },
  {
    id: 72,
    question:
      "For an inter-facility transfer under AMATS, which of the following is required?",
    options: [
      "Only the patient's verbal consent",
      "Physician authorization, receiving facility acceptance, and appropriate crew/equipment",
      "Only the receiving hospital's agreement",
      "The patient's family member's signature only",
    ],
    correctAnswer: 1,
    explanation:
      "AMATS requires three elements for inter-facility transfer: 1) physician authorization from the sending facility, 2) acceptance by the receiving facility, and 3) verification that the EMS crew's training and equipment are appropriate for the patient's condition.",
    category: "AMATS",
  },
  {
    id: 73,
    question:
      "The standard communication format in the AMATS network includes:",
    options: [
      "Unit identification, location, patient status, request or notification",
      "Only the patient's name and vital signs",
      "Only the destination hospital",
      "The dispatcher's name and the weather conditions",
    ],
    correctAnswer: 0,
    explanation:
      "AMATS standard communication follows: unit identification → location → patient status report → request or notification. This ensures clear, complete, and consistent communication.",
    category: "AMATS",
  },
  {
    id: 74,
    question:
      "In areas with limited radio coverage, AMATS may utilize alternative communication methods including:",
    options: [
      "Only face-to-face communication",
      "Cellular phones, satellite communications, or relay systems",
      "Carrier pigeons",
      "Public address systems only",
    ],
    correctAnswer: 1,
    explanation:
      "In rural and mountainous areas of the Philippines with limited radio coverage, AMATS may use cellular phones, satellite communications, or relay systems to maintain contact between field units and dispatch.",
    category: "AMATS",
  },
  {
    id: 75,
    question:
      "The national emergency hotline number being rolled out in the Philippines is:",
    options: ["911", "8888", "117", "166"],
    correctAnswer: 0,
    explanation:
      "The Philippines is rolling out 911 as the national emergency hotline number, replacing various local emergency numbers and providing a unified access point for emergency services including AMATS.",
    category: "AMATS",
  },
  {
    id: 76,
    question:
      "AMATS operates at which levels of coordination?",
    options: [
      "Only the national level",
      "Only the local level",
      "National, regional, and local levels",
      "Only the regional level",
    ],
    correctAnswer: 2,
    explanation:
      "AMATS operates at national (disaster coordination), regional, and local (daily dispatch and transfers) levels, providing an integrated coordination system across all levels of the Philippine EMS system.",
    category: "AMATS",
  },
  {
    id: 77,
    question:
      "Which of the following is a Priority 2 (Urgent) response under AMATS?",
    options: [
      "Cardiac arrest",
      "Serious but not immediately life-threatening condition",
      "Scheduled hospital transfer",
      "Medical standby at a concert",
    ],
    correctAnswer: 1,
    explanation:
      "Priority 2 (Urgent) involves serious conditions that are not immediately life-threatening, requiring prompt but not emergency response (no lights and sirens typically needed). Cardiac arrest is Priority 1; scheduled transfers are Priority 3.",
    category: "AMATS",
  },
  {
    id: 78,
    question:
      "When communicating with medical direction using the SBAR format, the 'R' stands for:",
    options: [
      "Response",
      "Recommendation",
      "Reference",
      "Regulation",
    ],
    correctAnswer: 1,
    explanation:
      "SBAR stands for Situation, Background, Assessment, Recommendation. The 'Recommendation' component is where the provider states what they need or suggest for the patient's care.",
    category: "AMATS",
  },

  // ===== Legal/Ethical (12 questions) =====
  {
    id: 79,
    question:
      "The four elements required to prove negligence are:",
    options: [
      "Duty, breach, proximate cause, and damages",
      "Intent, action, result, and compensation",
      "Duty, malice, intent, and harm",
      "Negligence, causation, liability, and penalty",
    ],
    correctAnswer: 0,
    explanation:
      "To prove negligence, all four elements must be established: 1) Duty to act existed, 2) Duty was breached (standard of care not met), 3) The breach was the proximate cause of harm, and 4) Actual damages resulted.",
    category: "Legal/Ethical",
  },
  {
    id: 80,
    question:
      "A competent adult patient refuses treatment. The EMS provider should:",
    options: [
      "Treat the patient anyway because it's an emergency",
      "Restrain the patient for their own safety",
      "Inform the patient of the risks of refusal, document the refusal with a witness signature, and have the patient sign a refusal form",
      "Call the police to force treatment",
    ],
    correctAnswer: 2,
    explanation:
      "Competent adults have the right to refuse treatment. The provider must inform them of risks, document the refusal thoroughly, obtain a signed refusal, and have it witnessed.",
    category: "Legal/Ethical",
  },
  {
    id: 81,
    question:
      "Abandonment in EMS occurs when:",
    options: [
      "A provider fails to respond to a call",
      "Care is terminated without ensuring an equal or higher level of care has assumed responsibility",
      "A provider takes a lunch break during a shift",
      "A patient is discharged from the hospital",
    ],
    correctAnswer: 1,
    explanation:
      "Abandonment is the termination of care without ensuring that an equal or higher level of care has been assumed by another qualified provider. Proper patient turnover is essential to prevent abandonment.",
    category: "Legal/Ethical",
  },
  {
    id: 82,
    question:
      "The legal doctrine 'res ipsa loquitur' means:",
    options: [
      "Let the buyer beware",
      "The thing speaks for itself",
      "Innocent until proven guilty",
      "Above all, do no harm",
    ],
    correctAnswer: 1,
    explanation:
      "Res ipsa loquitur ('the thing speaks for itself') applies when negligence is so obvious that no expert testimony is needed to prove it occurred, such as dropping a patient from a stretcher.",
    category: "Legal/Ethical",
  },
  {
    id: 83,
    question:
      "An off-duty EMS provider witnesses a car accident and stops to help. Legal protection for this action is provided by:",
    options: [
      "The EMS provider's employment contract",
      "The Good Samaritan Law",
      "The patient's consent form",
      "The hospital's liability insurance",
    ],
    correctAnswer: 1,
    explanation:
      "The Good Samaritan Law protects individuals who voluntarily render emergency care in good faith, without compensation, and without gross negligence or willful misconduct.",
    category: "Legal/Ethical",
  },
  {
    id: 84,
    question:
      "When does an EMS provider have a 'duty to act'?",
    options: [
      "At all times, whether on duty or off duty",
      "Only when the provider's name is specifically called",
      "When on duty and dispatched to a call, or when patient contact has been initiated",
      "Only during mass casualty incidents",
    ],
    correctAnswer: 2,
    explanation:
      "A duty to act typically exists when the provider is on duty and dispatched to a call, or when they have initiated patient contact. Off-duty providers generally have no legal duty to act (moral obligation may differ).",
    category: "Legal/Ethical",
  },
  {
    id: 85,
    question:
      "The principle of 'implied consent' applies when:",
    options: [
      "A competent patient verbally agrees to treatment",
      "A patient signs a written consent form",
      "An unconscious patient requires life-saving treatment",
      "A patient's family member agrees to treatment",
    ],
    correctAnswer: 2,
    explanation:
      "Implied consent applies when a patient is unable to give expressed consent (unconscious, altered mental status) and it is assumed they would agree to life-saving treatment if they could.",
    category: "Legal/Ethical",
  },
  {
    id: 86,
    question:
      "The golden rule of documentation in EMS is:",
    options: [
      "Always write more than you think is necessary",
      "If it wasn't documented, it wasn't done",
      "Only document abnormal findings",
      "Documentation can be completed days after the call",
    ],
    correctAnswer: 1,
    explanation:
      "'If it wasn't documented, it wasn't done' is the fundamental principle of EMS documentation. All assessments, interventions, patient responses, and communications must be recorded accurately and promptly.",
    category: "Legal/Ethical",
  },
  {
    id: 87,
    question:
      "Standing orders differ from protocols in that standing orders:",
    options: [
      "Require real-time physician consultation",
      "Are pre-authorized treatment instructions that do not require real-time physician consultation",
      "Are only used in hospital settings",
      "Apply only to ALS providers",
    ],
    correctAnswer: 1,
    explanation:
      "Standing orders are pre-authorized by medical direction and allow EMS providers to perform specific interventions without requiring real-time physician consultation. Protocols are broader clinical guidelines.",
    category: "Legal/Ethical",
  },
  {
    id: 88,
    question:
      "A minor patient presents with a laceration requiring treatment, but no parent or guardian is available. The EMS provider should:",
    options: [
      "Refuse treatment until a guardian arrives",
      "Treat under implied consent, as emergency care of a minor cannot be delayed",
      "Have the minor sign their own consent form",
      "Call the police to authorize treatment",
    ],
    correctAnswer: 1,
    explanation:
      "In emergency situations, minors can be treated under implied consent when no parent or guardian is available. Emergency care cannot be delayed for consent when the child's life or health is at risk.",
    category: "Legal/Ethical",
  },
  {
    id: 89,
    question:
      "Which of the following is an example of online medical control?",
    options: [
      "Following a written treatment protocol",
      "Calling the base station hospital physician for guidance on a specific patient",
      "Attending a continuing education session",
      "Reviewing PCRs during quality improvement",
    ],
    correctAnswer: 1,
    explanation:
      "Online medical control involves real-time, direct communication with a physician during an emergency response. Written protocols, training, and retrospective reviews are forms of offline (indirect) medical control.",
    category: "Legal/Ethical",
  },
  {
    id: 90,
    question:
      "Republic Act No. 10871 is significant because it:",
    options: [
      "Establishes the Philippine 911 system",
      "Mandates Basic Life Support training in basic education schools",
      "Creates the TESDA NCII certification",
      "Regulates pharmaceutical products",
    ],
    correctAnswer: 1,
    explanation:
      "RA 10871, the Basic Life Support for Schools Act, mandates BLS training for basic education students in the Philippines to improve community CPR response rates and strengthen the first link of the Chain of Survival.",
    category: "Legal/Ethical",
  },

  // ===== Drugs (12 questions) =====
  {
    id: 91,
    question:
      "Before assisting a patient with their prescribed nitroglycerin, the EMS provider must FIRST:",
    options: [
      "Check the patient's respiratory rate",
      "Check the patient's blood pressure",
      "Check the patient's temperature",
      "Check the expiration date only",
    ],
    correctAnswer: 1,
    explanation:
      "Blood pressure must be checked before nitroglycerin administration. Nitroglycerin should not be given if systolic BP is below 90 mmHg due to the risk of severe hypotension.",
    category: "Drugs",
  },
  {
    id: 92,
    question:
      "Which medication should NOT be administered to a patient who has taken sildenafil (Viagra) within the past 24 hours?",
    options: [
      "Aspirin",
      "Nitroglycerin",
      "Oral glucose",
      "Albuterol",
    ],
    correctAnswer: 1,
    explanation:
      "PDE-5 inhibitors (sildenafil/Viagra, tadalafil/Cialis) combined with nitroglycerin can cause severe, life-threatening hypotension. Ask about these medications before administering nitroglycerin.",
    category: "Drugs",
  },
  {
    id: 93,
    question:
      "The correct dose of aspirin for a suspected acute coronary syndrome patient is:",
    options: [
      "81 mg swallowed whole",
      "324 mg chewed (non-enteric coated preferred)",
      "650 mg swallowed whole",
      "162 mg dissolved under the tongue",
    ],
    correctAnswer: 1,
    explanation:
      "The standard prehospital aspirin dose for suspected ACS is 324 mg (four 81 mg tablets) chewed, not swallowed whole. Chewing provides faster absorption. Non-enteric coated tablets are preferred.",
    category: "Drugs",
  },
  {
    id: 94,
    question:
      "Epinephrine auto-injector should be administered into which location?",
    options: [
      "Deltoid muscle of the upper arm",
      "Anterolateral thigh (vastus lateralis)",
      "Gluteal muscle",
      "Forearm",
    ],
    correctAnswer: 1,
    explanation:
      "The anterolateral thigh (vastus lateralis muscle) is the recommended injection site for epinephrine auto-injectors. This muscle provides reliable IM absorption, especially in anaphylaxis.",
    category: "Drugs",
  },
  {
    id: 95,
    question:
      "Oral glucose should NOT be given to a patient who is:",
    options: [
      "Conscious and able to swallow",
      "Unconscious or unable to swallow safely",
      "Complaining of hunger",
      "A known diabetic who is alert",
    ],
    correctAnswer: 1,
    explanation:
      "Oral glucose must NEVER be given to an unconscious patient or anyone unable to swallow safely due to the risk of aspiration. Unconscious hypoglycemic patients require IM glucagon or IV dextrose.",
    category: "Drugs",
  },
  {
    id: 96,
    question:
      "The most common side effect of albuterol administration is:",
    options: [
      "Bradycardia",
      "Tachycardia",
      "Hypotension",
      "Respiratory depression",
    ],
    correctAnswer: 1,
    explanation:
      "Tachycardia is the most common side effect of albuterol due to beta-1 receptor stimulation. Monitor heart rate during repeated dosing. Tremor and nervousness are also common.",
    category: "Drugs",
  },
  {
    id: 97,
    question:
      "Which drug is the FIRST-LINE treatment for anaphylaxis?",
    options: [
      "Diphenhydramine (Benadryl)",
      "Epinephrine",
      "Albuterol",
      "Methylprednisolone",
    ],
    correctAnswer: 1,
    explanation:
      "Epinephrine is the only first-line treatment for anaphylaxis. It reverses vasodilation, bronchoconstriction, and angioedema. Antihistamines (diphenhydramine) and steroids are adjuncts given AFTER epinephrine.",
    category: "Drugs",
  },
  {
    id: 98,
    question:
      "Activated charcoal is most effective when administered within what time frame after ingestion?",
    options: [
      "4 hours",
      "2 hours",
      "1 hour",
      "6 hours",
    ],
    correctAnswer: 2,
    explanation:
      "Activated charcoal is most effective within 1 hour of ingestion. Beyond this time, its effectiveness diminishes significantly as the substance is absorbed from the GI tract.",
    category: "Drugs",
  },
  {
    id: 99,
    question:
      "After administering naloxone to an opioid overdose patient, the provider should:",
    options: [
      "Cancel the ambulance because the patient is now alert",
      "Always transport the patient, as re-sedation may occur when naloxone wears off",
      "Administer diphenhydramine to prevent allergic reaction",
      "Withhold further naloxone even if respiratory depression returns",
    ],
    correctAnswer: 1,
    explanation:
      "Naloxone has a shorter duration of action than most opioids. Patients must always be transported because they may re-sedate and experience recurrent respiratory depression when naloxone wears off.",
    category: "Drugs",
  },
  {
    id: 100,
    question:
      "The target SpO2 for most patients receiving supplemental oxygen is:",
    options: [
      "80-85%",
      "88-92%",
      "94-99%",
      "100%",
    ],
    correctAnswer: 2,
    explanation:
      "The target SpO2 for most patients is 94-99%. For patients with known COPD, the target is lower (88-92%) to avoid suppressing their hypoxic respiratory drive.",
    category: "Drugs",
  },
  {
    id: 101,
    question:
      "Glucagon is indicated for hypoglycemia when the patient is:",
    options: [
      "Conscious and able to swallow oral glucose",
      "Unconscious or unable to swallow safely, when IV access is unavailable",
      "Experiencing hyperglycemia",
      "Having a mild headache only",
    ],
    correctAnswer: 1,
    explanation:
      "Glucagon is used for severe hypoglycemia when the patient is unconscious or unable to swallow and IV access is not available. It is given IM and works by mobilizing glycogen from the liver.",
    category: "Drugs",
  },
  {
    id: 102,
    question:
      "Oral Rehydration Salts (ORS) are most appropriate for a patient with:",
    options: [
      "Severe dehydration requiring IV fluid resuscitation",
      "Mild to moderate dehydration from diarrhea who can tolerate oral fluids",
      "Unconsciousness from head injury",
      "Active gastrointestinal bleeding",
    ],
    correctAnswer: 1,
    explanation:
      "ORS is appropriate for mild to moderate dehydration in patients who can tolerate oral fluids. Severe dehydration, unconsciousness, or inability to swallow require IV fluid resuscitation.",
    category: "Drugs",
  },

  // ===== TESDA Standards (10 questions) =====
  {
    id: 103,
    question:
      "The TESDA National Certificate II (NCII) for EMS certifies competency at which level?",
    options: [
      "Paramedic",
      "EMS First Responder",
      "EMT-Intermediate",
      "Emergency Physician",
    ],
    correctAnswer: 1,
    explanation:
      "The TESDA NCII certification is for the EMS First Responder level, the entry-level certification for prehospital emergency care in the Philippines.",
    category: "TESDA Standards",
  },
  {
    id: 104,
    question:
      "The Philippine Qualifications Framework (PQF) level for the TESDA NCII EMS certification is:",
    options: [
      "PQF Level 1",
      "PQF Level 2",
      "PQF Level 3",
      "PQF Level 4",
    ],
    correctAnswer: 1,
    explanation:
      "The NCII certification corresponds to PQF Level 2, which requires the knowledge, skills, and attitudes to perform a defined range of activities involving standard routines and procedures.",
    category: "TESDA Standards",
  },
  {
    id: 105,
    question:
      "In the TESDA competency assessment, a candidate must demonstrate:",
    options: [
      "Only theoretical knowledge through written examination",
      "Only practical skills through demonstration",
      "Both theoretical knowledge and practical skills competency",
      "Only attendance at a training program",
    ],
    correctAnswer: 2,
    explanation:
      "TESDA competency assessment requires demonstration of both theoretical knowledge and practical skills. Candidates must pass both components to receive NCII certification.",
    category: "TESDA Standards",
  },
  {
    id: 106,
    question:
      "The standard career progression in Philippine EMS is:",
    options: [
      "EMT → First Responder → Paramedic",
      "First Responder (NCII) → EMT-Basic → EMT-Intermediate → Paramedic",
      "Paramedic → EMT → First Responder",
      "First Responder → Nurse → Doctor",
    ],
    correctAnswer: 1,
    explanation:
      "The career pathway begins with EMS First Responder (NCII), progresses to EMT-Basic, then EMT-Intermediate, and ultimately Paramedic. Each level expands the scope of practice.",
    category: "TESDA Standards",
  },
  {
    id: 107,
    question:
      "Which of the following is within the scope of practice of an EMS First Responder (NCII)?",
    options: [
      "Intravenous cannulation",
      "Basic life support, patient assessment, and spinal motion restriction",
      "Endotracheal intubation",
      "Administering IV medications",
    ],
    correctAnswer: 1,
    explanation:
      "The NCII First Responder scope includes BLS, patient assessment, spinal motion restriction, bleeding control, splinting, and assisting with prescribed medications. IV access and intubation are ALS skills.",
    category: "TESDA Standards",
  },
  {
    id: 108,
    question:
      "TESDA competency-based training means that:",
    options: [
      "All students must complete training in the same amount of time",
      "Students progress based on demonstrated competency rather than fixed time periods",
      "Only written tests determine competency",
      "Training is only theoretical",
    ],
    correctAnswer: 1,
    explanation:
      "Competency-based training means students advance when they demonstrate the required competencies, not based on fixed time periods. This allows learners to progress at their own pace.",
    category: "TESDA Standards",
  },
  {
    id: 109,
    question:
      "The TESDA Training Regulations for EMS are aligned with:",
    options: [
      "Only Philippine domestic standards",
      "ASEAN mutual recognition arrangements and international best practices",
      "Only American AHA standards",
      "Only European Resuscitation Council standards",
    ],
    correctAnswer: 1,
    explanation:
      "TESDA Training Regulations are aligned with ASEAN mutual recognition arrangements to facilitate cross-border recognition of qualifications and with international best practices for EMS training.",
    category: "TESDA Standards",
  },
  {
    id: 110,
    question:
      "Under TESDA standards, the NCII certification is valid for:",
    options: [
      "Lifetime (no renewal needed)",
      "5 years, after which recertification is required",
      "1 year only",
      "10 years",
    ],
    correctAnswer: 1,
    explanation:
      "TESDA NCII certificates are valid for 5 years. After this period, the holder must undergo recertification to ensure their skills and knowledge remain current.",
    category: "TESDA Standards",
  },
  {
    id: 111,
    question:
      "Which government agency is responsible for the ongoing development of professional licensure for EMS providers in the Philippines?",
    options: [
      "TESDA only",
      "Professional Regulation Commission (PRC) in coordination with DOH",
      "Department of Education (DepEd)",
      "Commission on Higher Education (CHED)",
    ],
    correctAnswer: 1,
    explanation:
      "The PRC, in coordination with DOH, is working toward a unified professional licensure system for EMS providers, complementing the existing TESDA certification framework.",
    category: "TESDA Standards",
  },
  {
    id: 112,
    question:
      "In the TESDA NCII assessment, a candidate who fails a competency unit may:",
    options: [
      "Never retake the assessment",
      "Retake only the failed competency unit(s) after additional training",
      "Automatically receive the certification anyway",
      "Only retake the entire assessment from the beginning",
    ],
    correctAnswer: 1,
    explanation:
      "Under TESDA's competency-based assessment system, candidates who fail specific competency units may undergo additional training and retake only the failed units, not the entire assessment.",
    category: "TESDA Standards",
  },
];
