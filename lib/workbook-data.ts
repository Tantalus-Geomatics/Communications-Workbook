import type { MicroSkillName } from './workbook-types';

export interface SkillExample {
  situation: string;
  reactiveLabel: string;
  reactiveText: string;
  constructiveLabel: string;
  constructiveText: string;
}

export interface PracticeTip {
  title: string;
  detail: string;
}

export interface CoreMicroSkill {
  id: string;
  number: string;
  pillar: 'conflict' | 'connection';
  name: MicroSkillName;
  subtitle: string;
  fullHeading: string;
  corePrinciple: string;
  comparisonHeading: string;
  examples: SkillExample[];
  howToApply: PracticeTip[];
  quickCue: string;
}

export interface PracticeTierInfo {
  id: 'tier1' | 'tier2' | 'tier3' | 'tier4';
  tierLabel: string;
  shortName: string;
  environment: string;
  description: string;
  pillar1Focus: string;
  pillar2Focus: string;
  dailyTitle: string;
  dailyOpportunityLabel: string;
  dailyOpportunityPlaceholder: string;
  dailyReflectionPlaceholder: string;
  weeklyExamplePlan: string;
}

export interface VocabularyGroup {
  category: string;
  words: string[];
}

export interface FauxFeelingRow {
  fauxFeeling: string;
  trueFeelings: string;
  unmetNeeds: string;
}

export interface SafetyCueRow {
  level: 'Green' | 'Yellow' | 'Red';
  subtitle: string;
  signals: string;
  meaning: string;
  action: string;
}

export const WORKBOOK_INTRO = {
  title: 'Communication Mastery & Deliberate Practice Workbook',
  lead: 'Lasting change in how we communicate comes from deliberate, low-stakes repetition rather than trying to force new habits in the middle of a high-stress moment. Just as you would prepare and run mock scenarios before an important field test, this workbook gives you a structured system to train both steadiness under conflict (Pillar 1) and warmth & playful connection (Pillar 2).',
  pillar2Philosophy:
    'Playful connection is not a performance or a persuasion tactic. It is warm, lighthearted curiosity offered with zero obligation and an open exit. When someone feels completely free to say "no," step back, or keep things purely casual without facing pressure, guilt, or awkwardness, they feel genuinely safe and at ease around you.',
  sections: [
    {
      label: 'Section 1 — Reference Sheet',
      description:
        'Review all eight core micro-skills across Pillar 1 (Conflict) and Pillar 2 (Warmth & Playful Connection), check the Safety & Reciprocity Guide, and browse the Feelings & Needs vocabulary.',
    },
    {
      label: 'Section 2 — Daily Practice & Tier Log',
      description:
        'Spend 2 minutes in the morning setting intentions and boundaries, plan opportunities across Tiers 1–4 with optional cue calibration, and spend 8 minutes in the evening on your debrief and wins.',
    },
    {
      label: 'Section 3 — Weekly Calibration & Tier Log',
      description:
        'Spend 20 minutes every Sunday mapping weekly tier opportunities, auditing conflict triggers and positive connection patterns, scripting a Conflict Redo or Connection Rehearsal, and reviewing growth without shame.',
    },
  ],
};

export const CORE_MICRO_SKILLS: CoreMicroSkill[] = [
  {
    id: 'skill-1',
    number: '01',
    pillar: 'conflict',
    name: 'Somatic & Tone Catching',
    subtitle: 'The Circuit Breaker',
    fullHeading: 'Skill 1: Somatic & Tone Catching (The Circuit Breaker)',
    corePrinciple:
      'Reactivity begins in the body before it reaches your voice. Catching physical tension and noticing when a sharp, stern, or "disagreeable" tone starts to emerge allows you to pause and regulate your nervous system before words cause unintended harm.',
    comparisonHeading: 'Examples: Reactive vs. Constructive',
    quickCue: 'Notice jaw, chest, or stomach tension first. Count 5 full seconds before speaking or typing.',
    examples: [
      {
        situation: 'When receiving unexpected criticism',
        reactiveLabel: 'Reactive',
        reactiveText:
          'Speaking louder, faster, or with a clipped, defensive edge ("That\'s completely unreasonable").',
        constructiveLabel: 'Constructive',
        constructiveText:
          'Noticing jaw or stomach tightness, taking one slow breath, and lowering your vocal pace ("Let me take a breath for a second so I can really hear what you\'re saying").',
      },
      {
        situation: 'When feeling rushed or overbooked during work',
        reactiveLabel: 'Reactive',
        reactiveText:
          'Firing off a blunt, hurried text message while distracted ("I don\'t have time for this right now").',
        constructiveLabel: 'Constructive',
        constructiveText:
          'Recognizing physical rush/adrenaline and pausing ("I\'m in the middle of a site task and want to give this proper attention—can I call you at 5:30 PM?").',
      },
      {
        situation: 'When a conversation starts spiraling into a debate',
        reactiveLabel: 'Reactive',
        reactiveText: 'Pushing through while visibly agitated or issuing an ultimatum.',
        constructiveLabel: 'Constructive',
        constructiveText:
          'Calling a clean, non-punitive time-out ("I\'m feeling my chest tighten up and I don\'t want to speak out of frustration. Can we take 15 minutes to cool down and come back to this?").',
      },
    ],
    howToApply: [
      {
        title: 'Identify Your Early Warning Signs',
        detail:
          'Know your top three physical cues (e.g., jaw clenching, shallow breathing, stomach knots, heat in the face).',
      },
      {
        title: 'Use the 5-Second Rule',
        detail:
          'Whenever you feel a surge of defensiveness, count five full seconds before speaking or typing.',
      },
      {
        title: 'Protect Your Bandwidth',
        detail:
          'Check whether your tone is actually about the conversation—or about skipped meals, poor sleep, or an overpacked schedule.',
      },
    ],
  },
  {
    id: 'skill-2',
    number: '02',
    pillar: 'conflict',
    name: 'Observation Without Evaluation',
    subtitle: 'Separating Facts From Stories',
    fullHeading: 'Skill 2: Observation Without Evaluation',
    corePrinciple:
      'When we mix what we observe with our judgments, labels, or diagnoses, people hear criticism and put up their armor. Pure observation describes only what a video camera would record—specific words, actions, and timing—separating facts from the stories our minds create.',
    comparisonHeading: 'Examples: Evaluation vs. Observation',
    quickCue: 'Apply the "Video Camera" test: describe specific words and timing without "always," "never," or motive labels.',
    examples: [
      {
        situation: 'Addressing how someone spoke to you',
        reactiveLabel: 'Evaluation (Mixed)',
        reactiveText: '"You\'re being condescending and dismissing my research."',
        constructiveLabel: 'Observation (Pure)',
        constructiveText:
          '"When you said \'I can\'t make sense of that data\' before I finished sharing the metrics I read, I felt unheard."',
      },
      {
        situation: 'Responding to feedback about your own tone',
        reactiveLabel: 'Evaluation (Mixed)',
        reactiveText: '"You\'re gaslighting me and trying to control how I express myself."',
        constructiveLabel: 'Observation (Pure)',
        constructiveText:
          '"When you brought up my tone over text while I was working, I felt unsettled and defensive."',
      },
      {
        situation: 'Addressing a change in plans',
        reactiveLabel: 'Evaluation (Mixed)',
        reactiveText: '"You\'re being flaky and don\'t prioritize our time."',
        constructiveLabel: 'Observation (Pure)',
        constructiveText:
          '"When our 6:30 PM dinner plans shifted to 8:30 PM at the last minute, I felt disappointed because I had cleared my evening to spend time together."',
      },
      {
        situation: 'Discussing differing opinions in a group',
        reactiveLabel: 'Evaluation (Mixed)',
        reactiveText: '"People here are under-informed and over-opinionated."',
        constructiveLabel: 'Observation (Pure)',
        constructiveText:
          '"When I hear proposals that don\'t account for the budget figures from last week\'s council meeting, I feel concerned about how the project will be funded."',
      },
    ],
    howToApply: [
      {
        title: 'Use the "Video Camera" Test',
        detail:
          'Ask yourself: Could a camera record this exact statement without interpreting anyone\'s motives?',
      },
      {
        title: 'Eliminate "Always" and "Never"',
        detail: 'Replace global character claims with one specific, recent timestamped moment.',
      },
      {
        title: 'Separate Story From Fact',
        detail:
          'Notice when your mind jumps to mind-reading (e.g., "They think I\'m lying" or "They\'re holding out for someone better") and anchor back to what was actually said.',
      },
    ],
  },
  {
    id: 'skill-3',
    number: '03',
    pillar: 'conflict',
    name: 'Empathy Before Education',
    subtitle: 'Building Safety First',
    fullHeading: 'Skill 3: Empathy Before Education',
    corePrinciple:
      'Never offer facts, corrections, logic, or explanations of your intent until the other person feels heard in their feelings and needs. When someone is hurting or overwhelmed, "educating" them feels like invalidation; reflecting their experience first builds immediate safety.',
    comparisonHeading: 'Examples: Education vs. Empathy',
    quickCue: 'Use a Validation Bridge ("It sounds like you\'re feeling X because you need Y") and wait for the exhale before explaining.',
    examples: [
      {
        situation: 'When someone shares how your words landed on them',
        reactiveLabel: 'Education First',
        reactiveText:
          '"I didn\'t mean it that way—I was just clarifying the facts so they wouldn\'t be misinformed."',
        constructiveLabel: 'Empathy First',
        constructiveText:
          '"It sounds like the way I phrased that landed as dismissive, and you want conversations to feel like a mutual exchange. Help me understand what that felt like on your end."',
      },
      {
        situation: 'When a friend or partner is stressed about health or work',
        reactiveLabel: 'Education First',
        reactiveText:
          '"Have you tried calling the clinic? You should really look into that program I sent you."',
        constructiveLabel: 'Empathy First',
        constructiveText:
          '"That sounds exhausting to carry all at once. It makes complete sense that you\'re feeling drained and just need some ease right now."',
      },
      {
        situation: 'When someone disagrees with you on a topic you\'ve researched',
        reactiveLabel: 'Education First',
        reactiveText: '"Actually, if you look at the numbers, that policy doesn\'t work."',
        constructiveLabel: 'Empathy First',
        constructiveText:
          '"I can see how much you care about fairness and protecting people in our community. Tell me more about what draws you to that approach."',
      },
    ],
    howToApply: [
      {
        title: 'Use a Validation Bridge',
        detail:
          'Before sharing your perspective, complete the sentence: "It sounds like you\'re feeling [emotion] because you value/need [need]—am I getting that right?"',
      },
      {
        title: 'Ask One Curious Question',
        detail:
          'When you feel the urge to correct someone, replace your statement with a genuine question ("What matters most to you about this?").',
      },
      {
        title: 'Wait for the "Exhale"',
        detail:
          'Only share your own facts or viewpoint after the other person confirms they feel understood (often marked by a visible sigh or softening in their voice).',
      },
    ],
  },
  {
    id: 'skill-4',
    number: '04',
    pillar: 'conflict',
    name: 'Early Vulnerable Expression',
    subtitle: 'Requests Over Demands',
    fullHeading: 'Skill 4: Early, Vulnerable Expression (Requests Over Demands)',
    corePrinciple:
      'Unspoken discomforts don\'t disappear—they accumulate silently until they erupt all at once. Voicing small feelings within 24 hours using "I feel... because I need..." statements—paired with a genuine request where the other person is free to say "no"—prevents resentment and builds deep trust.',
    comparisonHeading: 'Examples: Silent Collection / Demand vs. Early Request',
    quickCue: 'Voice small stings within 24 hours: Observation + Feeling + Need + Request (safe to hear "no").',
    examples: [
      {
        situation: 'Needing solo downtime after a heavy workweek',
        reactiveLabel: 'Silent / Demand',
        reactiveText: 'Saying yes when depleted, becoming irritable, or snapping when plans change.',
        constructiveLabel: 'Early Request',
        constructiveText:
          '"I\'ve had a really full week in the field and my bandwidth is low. I need a quiet evening at home to recharge—would you be open to us getting together tomorrow instead?"',
      },
      {
        situation: 'Feeling insecure about a relationship topic or timeline',
        reactiveLabel: 'Silent / Demand',
        reactiveText:
          'Quietly storing up resentment for weeks and unloading multiple grievances during an argument.',
        constructiveLabel: 'Early Request',
        constructiveText:
          '"When we talked about our winter plans earlier, I felt a wave of insecurity because I really value building a steady future together. Could we spend 15 minutes this weekend sharing where our heads are at?"',
      },
      {
        situation: 'Setting a boundary around difficult text conversations',
        reactiveLabel: 'Silent / Demand',
        reactiveText: '"Call me right now or this discussion is over."',
        constructiveLabel: 'Early Request',
        constructiveText:
          '"I care about working through this well, and I notice I get unsettled trying to discuss sensitive topics over text. Would you be willing to pause this until we can talk in person at 6:00 PM?"',
      },
    ],
    howToApply: [
      {
        title: 'The 24-Hour Rule',
        detail:
          'Commit to voicing any small sting, worry, or boundary within 24 hours while you are still calm.',
      },
      {
        title: 'Use the 4-Part Formula',
        detail:
          'Observation (When X happened) + Feeling (I felt Y) + Need (because I need Z) + Request (Would you be willing to...?).',
      },
      {
        title: 'Check If It\'s a True Request',
        detail:
          'How will you respond if the other person says "no"? If you can accept their "no" with grace and explore another way to meet your need, it is a true request.',
      },
    ],
  },
  {
    id: 'skill-5',
    number: '05',
    pillar: 'connection',
    name: 'Warm Presence & Genuine Curiosity',
    subtitle: 'Downshifting Out of Task-Mode',
    fullHeading: 'Skill 5: Warm Presence & Genuine Curiosity',
    corePrinciple:
      'Connection begins when you downshift out of task-mode and become genuinely interested in the person in front of you. Slowing your cadence, softening your posture, and asking curious questions about what lights someone up signals immediate emotional safety—far more than trying to impress, fix, or debate.',
    comparisonHeading: 'Examples: Task-Mode / Interviewing vs. Warm Presence',
    quickCue: 'Drop shoulders, slow your cadence by 15%, and follow what genuinely lights them up rather than rapid-fire factual questions.',
    examples: [
      {
        situation: 'Meeting someone at a coffee shop, climbing gym, or social event',
        reactiveLabel: 'Task-Mode / Interviewing',
        reactiveText:
          'Rapid-fire factual questions ("Where do you work? How long have you lived here?") while standing stiffly or mentally planning your next line.',
        constructiveLabel: 'Warm Presence',
        constructiveText:
          'Relaxed shoulders, warm eye contact, and following a detail they actually care about ("You looked pretty focused on that route—have you been projecting that one for a while?").',
      },
      {
        situation: 'When someone shares an opinion or enthusiasm you don\'t fully share',
        reactiveLabel: 'Task-Mode / Debating',
        reactiveText:
          'Correcting a detail or explaining why another approach is better ("Actually, the data shows that\'s not really effective").',
        constructiveLabel: 'Warm Presence',
        constructiveText:
          'Turning on genuine curiosity ("That\'s interesting—what got you into that?" or "I love how much thought you\'ve put into this").',
      },
      {
        situation: 'Running into an acquaintance while busy',
        reactiveLabel: 'Task-Mode',
        reactiveText: 'Speaking quickly with clipped energy and glancing at your phone.',
        constructiveLabel: 'Warm Presence',
        constructiveText:
          'Pausing for 30 seconds, putting your phone away, smiling, and offering an unhurried greeting ("Hey, really good to see you—how\'s your week treating you?").',
      },
    ],
    howToApply: [
      {
        title: 'The 30-Second Grounding Reset',
        detail:
          'Before walking into a room or approaching someone, drop your shoulders, unclench your jaw, take one slow exhale, and shift from "How am I coming across?" to "What is interesting about this person?"',
      },
      {
        title: 'Speak 15% Slower',
        detail:
          'Calm, unhurried vocal pacing communicates steadiness and prevents nervous energy from coming across as intensity.',
      },
      {
        title: 'Use Their Name Naturally',
        detail: 'Remember and use the person\'s name warmly without overdoing it.',
      },
    ],
  },
  {
    id: 'skill-6',
    number: '06',
    pillar: 'connection',
    name: 'Observation-Based Appreciation',
    subtitle: 'Specific Warmth Without Pressure',
    fullHeading: 'Skill 6: Observation-Based Appreciation',
    corePrinciple:
      'In NVC, genuine appreciation names what you specifically observed and how it positively affected you—without flattery, exaggeration, or expecting anything in return. Specific, grounded compliments make people feel genuinely seen rather than put on the spot or placed on a pedestal.',
    comparisonHeading: 'Examples: Generic / Heavy vs. Observation-Based Appreciation',
    quickCue: 'Compliment choices, energy, or humor specifically—and drop the hook without waiting for validation back.',
    examples: [
      {
        situation: 'Complimenting someone you\'re chatting with',
        reactiveLabel: 'Generic / Pressured',
        reactiveText:
          '"You\'re gorgeous" or "You\'re the most amazing person I\'ve met all week." (Can feel rehearsed, overly intense, or create pressure to reciprocate.)',
        constructiveLabel: 'Observation-Based',
        constructiveText: '"You have a really great laugh—it immediately lightens up the whole table."',
      },
      {
        situation: 'Appreciating someone\'s style or energy',
        reactiveLabel: 'Generic / Heavy',
        reactiveText: '"I\'m so lucky you\'re even talking to me."',
        constructiveLabel: 'Observation-Based',
        constructiveText:
          '"I love how animated you get when you talk about your trip—it\'s genuinely fun to listen to."',
      },
      {
        situation: 'Sending a warm follow-up text after a good interaction',
        reactiveLabel: 'Heavy / Obligating',
        reactiveText:
          'Sending multiple long paragraphs about how meaningful the conversation was and asking if they felt the same way.',
        constructiveLabel: 'Observation-Based',
        constructiveText:
          '"Really enjoyed our chat about books today. Hope the rest of your week goes smoothly—no need to reply if you\'re swamped."',
      },
    ],
    howToApply: [
      {
        title: 'Compliment Choices, Energy, or Actions First',
        detail:
          'Notice things they chose or expressed (humor, perspective, style, focus, warmth) rather than leading with generic comments about appearance.',
      },
      {
        title: 'Drop the Hook',
        detail:
          'Deliver the compliment cleanly and let it land—don\'t linger waiting for validation or a compliment back.',
      },
      {
        title: 'Keep It Proportional',
        detail: 'Match the warmth of your appreciation to the actual depth of the relationship.',
      },
    ],
  },
  {
    id: 'skill-7',
    number: '07',
    pillar: 'connection',
    name: 'Playful Banter With an Open Exit',
    subtitle: 'Low-Stakes Game of Catch',
    fullHeading: 'Skill 7: Playful Banter With an Open Exit',
    corePrinciple:
      'Lighthearted rapport works like a low-stakes game of catch, rooted in NVC\'s principle of Requests Over Demands. You toss one playful observation, lighthearted assumption, or gentle tease—and then pause to read the other person\'s cues. If they toss it back, you keep playing; if they respond neutrally or seem busy, you smoothly return to friendly conversation with zero resentment or pursuit.',
    comparisonHeading: 'Examples: Pressured / Pursuing vs. Playful With an Open Exit',
    quickCue: 'One toss, one pause. Offer invitations with zero obligation and respect the very first Yellow/Red cue cleanly.',
    examples: [
      {
        situation: 'Playful teasing during a casual conversation',
        reactiveLabel: 'Pressured / Sharp',
        reactiveText:
          'Poking at an actual insecurity, or doubling down with three jokes in a row when the first one didn\'t land.',
        constructiveLabel: 'Playful & Safe',
        constructiveText:
          'Smiling warmly after they mention a quirky preference ("Pineapple on pizza? Okay, I see you like living dangerously."), then pausing to see if they laugh or play back.',
      },
      {
        situation: 'Inviting someone to connect further',
        reactiveLabel: 'Pressured / Cornering',
        reactiveText:
          '"Give me your number so we can hang out this weekend" or pushing for a specific day when they hesitate.',
        constructiveLabel: 'Open Exit',
        constructiveText:
          '"I\'ve really enjoyed talking with you. I have to head out soon, but I\'d love to grab coffee sometime if you\'re up for it—totally fine if not." (Or offering your number so they hold complete choice.)',
      },
      {
        situation: 'Ending a text exchange or conversation',
        reactiveLabel: 'Jamming the Door',
        reactiveText:
          'Saying "I\'ll let you go" and then sending two or three extra messages to keep the thread alive.',
        constructiveLabel: 'Clean Exit',
        constructiveText:
          'Ending on a warm, light note and stopping immediately when they signal they are busy or wrapping up.',
      },
    ],
    howToApply: [
      {
        title: 'One Toss, One Pause',
        detail: 'Never escalate twice without a clear green cue in between.',
      },
      {
        title: 'Tease About Strength or Quirks, Never Insecurities',
        detail: 'Keep humor clearly affectionate, never sarcastic or cutting.',
      },
      {
        title: 'Respect the First "No" or Hesitation',
        detail:
          'Treat a polite decline or neutral response as helpful information, not a challenge to overcome.',
      },
    ],
  },
  {
    id: 'skill-8',
    number: '08',
    pillar: 'connection',
    name: 'Grounded Confidence',
    subtitle: 'No Shame Spirals',
    fullHeading: 'Skill 8: Grounded Confidence (No Shame Spirals)',
    corePrinciple:
      'In NVC, harsh self-judgment is violence turned inward. When a joke falls flat, a moment feels awkward, or someone isn\'t interested, swinging into self-deprecation ("I\'m so awkward," "Sorry for bothering you") unintentionally puts the burden on the other person to soothe and reassure you. Grounded confidence means staying kind to yourself and calm in your own skin so the other person never has to manage your feelings.',
    comparisonHeading: 'Examples: Shame Collapse vs. Grounded Confidence',
    quickCue: 'Own awkward moments lightly without self-deprecation; never apologize simply for initiating warm, respectful conversation.',
    examples: [
      {
        situation: 'When a playful comment lands awkwardly',
        reactiveLabel: 'Shame Collapse',
        reactiveText:
          '"Ugh, I\'m terrible at this, I don\'t know why I said that—sorry for being weird."',
        constructiveLabel: 'Grounded Confidence',
        constructiveText:
          'A light, self-aware smile ("Okay, that sounded way smoother in my head"), then smoothly moving on to the next topic.',
      },
      {
        situation: 'When someone declines an invitation or isn\'t interested',
        reactiveLabel: 'Shame Collapse / Self-Deprecation',
        reactiveText: '"I figured, no worries, I shouldn\'t have asked and made things uncomfortable."',
        constructiveLabel: 'Grounded Confidence',
        constructiveText: '"Totally fair, thanks for letting me know! Hope you have a great rest of your week."',
      },
      {
        situation: 'When you feel a spike of social anxiety before speaking',
        reactiveLabel: 'Shame Collapse',
        reactiveText: 'Beating yourself up internally for feeling nervous or freezing up.',
        constructiveLabel: 'Grounded Confidence',
        constructiveText:
          'Silently naming the feeling with self-empathy ("There\'s a wave of nervousness because I care about making people feel comfortable"), taking a breath, and taking one small, manageable step.',
      },
    ],
    howToApply: [
      {
        title: 'Audit Your Apologies',
        detail:
          'Only apologize if you actually crossed a boundary—never apologize for simply existing, initiating friendly conversation, or expressing polite interest.',
      },
      {
        title: 'Own Your Steadiness',
        detail: 'Remind yourself that awkward moments are normal, brief, and completely survivable.',
      },
      {
        title: 'Separate Outcome From Worth',
        detail:
          'A neutral response or a "no" means mismatch of timing or interest, not that you did something wrong or made someone uncomfortable.',
      },
    ],
  },
];

export const PILLAR_1_SKILLS = CORE_MICRO_SKILLS.filter((s) => s.pillar === 'conflict');
export const PILLAR_2_SKILLS = CORE_MICRO_SKILLS.filter((s) => s.pillar === 'connection');

export const SAFETY_RECIPROCITY_GUIDE = {
  heading: 'Safety & Reciprocity Calibration Guide',
  intro:
    'Use this real-time cue guide to take the guesswork out of reading comfort and interest—prioritizing emotional safety and effortless choice at every step.',
  cues: [
    {
      level: 'Green',
      subtitle: 'Reciprocation',
      signals:
        'Relaxed posture angled toward you; sustained eye contact and genuine smiling; asking you questions back; playful teasing; keeping the conversation going after natural pauses.',
      meaning: 'They feel comfortable, engaged, and open to continued connection.',
      action:
        'Stay relaxed and present. Safe to share observation-based appreciation, light banter, or a low-pressure invitation.',
    },
    {
      level: 'Yellow',
      subtitle: 'Neutral / Polite',
      signals:
        'Polite but brief answers; body angled partially away; glancing at phone, watch, or friends; smiling politely without adding to the thread.',
      meaning:
        'They may be busy, tired, distracted, or simply keeping things polite and friendly.',
      action:
        'Do not escalate. Drop playful teasing, keep your energy warm and brief, and wrap up smoothly ("Nice chatting with you—enjoy the rest of your day").',
    },
    {
      level: 'Red',
      subtitle: 'Boundary / Discomfort',
      signals:
        'Stepping back; closed-off posture; one-word replies; avoiding eye contact; explicitly saying they have to go, are busy, or need space.',
      meaning: 'They are signaling a clear boundary or discomfort.',
      action:
        'Exit immediately and cleanly. Smile briefly, honor the boundary on the very first cue with zero over-explaining or follow-up texts, and move on gracefully.',
    },
  ] satisfies SafetyCueRow[],
  mindfulnessCheck: {
    title: 'Pre-Interaction Mindfulness Check-In',
    duration: '30 Seconds',
    lead: 'Before stepping into a social setting or initiating a conversation, run this three-point check:',
    steps: [
      {
        label: '1. Body',
        detail: 'Drop shoulders, unclench jaw, exhale slowly.',
      },
      {
        label: '2. Intention',
        detail:
          '"My goal is warm curiosity and making this person\'s day 5% lighter—not securing an outcome."',
      },
      {
        label: '3. Exit',
        detail: '"I am completely okay with a Green, Yellow, or Red response."',
      },
    ],
  },
};

export const PRACTICE_TIERS: PracticeTierInfo[] = [
  {
    id: 'tier1',
    tierLabel: 'Tier 1: Solo',
    shortName: 'Solo Rehearsal',
    environment: 'Written & Mental Rehearsal',
    description:
      'Rewriting past interactions, scripting difficult conversations, and rehearsing grounded compliments or validation phrases out loud with zero social pressure.',
    pillar1Focus:
      'Rewriting tense moments in NVC format; rehearsing validation bridges.',
    pillar2Focus:
      'Rehearsing observation-based compliments, playful lines, and clean exits out loud so they feel natural in your voice.',
    dailyTitle: 'Tier 1: Solo Rehearsal (Written or Spoken Practice)',
    dailyOpportunityLabel: 'Planned Opportunity / Exercise',
    dailyOpportunityPlaceholder:
      'e.g., Rewrite a tense moment in NVC format, or rehearse 2 observation-based compliments aloud',
    dailyReflectionPlaceholder: 'Did I achieve my goal? How did the phrasing feel in my body?',
    weeklyExamplePlan:
      'Complete 3 evening trigger logs; script 1 tough conversation or 2 playful openers.',
  },
  {
    id: 'tier2',
    tierLabel: 'Tier 2: Low-Stakes',
    shortName: 'Low-Stakes',
    environment: 'Everyday Interactions',
    description:
      'Practicing warm presence, unhurried pacing, curious listening, and zero-pressure compliments with baristas, cashiers, contractors, or neighbors.',
    pillar1Focus:
      'Unhurried pacing and curious listening with clerks, contractors, or neighbors.',
    pillar2Focus:
      'Practicing warm presence, relaxed eye contact, and one specific, zero-pressure compliment in everyday errands.',
    dailyTitle: 'Tier 2: Low-Stakes Interaction (Everyday Encounters)',
    dailyOpportunityLabel: 'Planned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Warm unhurried greeting with a barista, store clerk, contractor, or neighbor',
    dailyReflectionPlaceholder: 'Did I achieve my goal? What went well, and what would I adjust?',
    weeklyExamplePlan:
      'Practice unhurried presence and 1 grounded compliment across 5 everyday encounters.',
  },
  {
    id: 'tier3',
    tierLabel: 'Tier 3: Trusted Circle',
    shortName: 'Trusted Circle',
    environment: 'Friends, Family & Peers',
    description:
      'Practicing Empathy Before Education, Early Vulnerable Expression, genuine curiosity, and lighthearted banter with people you know and care about.',
    pillar1Focus:
      'Empathy before education; voicing small discomforts within 24 hours.',
    pillar2Focus:
      'Practicing Dale Carnegie curiosity, lighthearted banter, and grounded humor with friends and peers.',
    dailyTitle: 'Tier 3: Trusted Circle (Friends, Family, or Colleagues)',
    dailyOpportunityLabel: 'Planned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Coffee with a friend, check-in with a coworker, or playful banter with peers',
    dailyReflectionPlaceholder: 'Did I achieve my goal? Did I lead with empathy or warm curiosity?',
    weeklyExamplePlan:
      'Practice Empathy Before Education or lighthearted curiosity during 3 discussions with friends/family.',
  },
  {
    id: 'tier4',
    tierLabel: 'Tier 4: High-Stakes',
    shortName: 'High-Stakes',
    environment: 'Friction OR High-Interest Connection',
    description:
      'Applying steadiness under real activation—whether regulating defensiveness during conflict or initiating warm banter/interest while calibrating Green/Yellow/Red cues.',
    pillar1Focus:
      'Pausing defensiveness, catching sharp tone, and validating impact during conflict.',
    pillar2Focus:
      'Initiating playful banter or expressing genuine interest in high-stakes social moments while reading Green/Yellow/Red cues and keeping an open exit.',
    dailyTitle: 'Tier 4: High-Stakes (Friction OR High-Interest Connection)',
    dailyOpportunityLabel: 'Planned or Unplanned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Navigating a tough client quote, holding a boundary, or starting a warm playful chat in a high-interest social moment',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? How well did I regulate my nervous system or honor cues?',
    weeklyExamplePlan:
      'Voice small discomforts within 24h; honor first Yellow/Red cue cleanly in social/connection moments.',
  },
];

export const FEELINGS_AND_NEEDS_ADDENDUM = {
  heading: 'Expanded Vocabulary: Feelings and Needs',
  sublabel: 'Addendum to Section 1 · Reference Sheet',
  introPrefix: 'Using a precise vocabulary allows you to pinpoint what is happening internally—',
  introFormula: '“I am feeling [Feeling] because I am needing [Need]”',
  introSuffix: '—before deciding on a clear, actionable request.',
  feelingsMet: [
    {
      category: 'Affectionate & Warm',
      words: [
        'Appreciative',
        'compassionate',
        'friendly',
        'grateful',
        'loving',
        'open-hearted',
        'sympathetic',
        'tender',
        'warm',
      ],
    },
    {
      category: 'Peaceful & Grounded',
      words: [
        'Calm',
        'centered',
        'comfortable',
        'content',
        'fulfilled',
        'mellow',
        'quiet',
        'relaxed',
        'relieved',
        'secure',
        'serene',
        'steady',
        'tranquil',
      ],
    },
    {
      category: 'Joyful & Energized',
      words: [
        'Amused',
        'delighted',
        'eager',
        'ecstatic',
        'elated',
        'enthusiastic',
        'excited',
        'happy',
        'hopeful',
        'invigorated',
        'joyful',
        'optimistic',
        'playful',
        'thrilled',
      ],
    },
    {
      category: 'Engaged & Curious',
      words: [
        'Absorbed',
        'alert',
        'curious',
        'engrossed',
        'fascinated',
        'inspired',
        'interested',
        'intrigued',
        'involved',
        'stimulated',
      ],
    },
    {
      category: 'Confident & Empowered',
      words: [
        'Assured',
        'capable',
        'clear-headed',
        'confident',
        'empowered',
        'proud',
        'resilient',
        'strong',
      ],
    },
  ] satisfies VocabularyGroup[],
  feelingsUnmet: [
    {
      category: 'Afraid & Anxious',
      words: [
        'Apprehensive',
        'cautious',
        'dread',
        'fearful',
        'guarded',
        'insecure',
        'jittery',
        'nervous',
        'overwhelmed',
        'panicked',
        'scared',
        'uneasy',
        'vulnerable',
        'worried',
      ],
    },
    {
      category: 'Angry & Frustrated',
      words: [
        'Aggravated',
        'annoyed',
        'bitter',
        'exasperated',
        'frustrated',
        'furious',
        'impatient',
        'irked',
        'irritated',
        'resentful',
      ],
    },
    {
      category: 'Sad & Heavy',
      words: [
        'Depressed',
        'despondent',
        'disappointed',
        'discouraged',
        'disheartened',
        'gloomy',
        'grief-stricken',
        'heavy-hearted',
        'helpless',
        'hopeless',
        'lonely',
        'melancholy',
        'sorrowful',
        'unhappy',
      ],
    },
    {
      category: 'Disconnected & Detached',
      words: [
        'Alienated',
        'aloof',
        'apathetic',
        'bored',
        'detached',
        'distant',
        'flat',
        'indifferent',
        'numb',
        'withdrawn',
      ],
    },
    {
      category: 'Confused & Unsettled',
      words: [
        'Ambivalent',
        'baffled',
        'bewildered',
        'conflicted',
        'disoriented',
        'doubtful',
        'hesitant',
        'lost',
        'perplexed',
        'skeptical',
        'torn',
        'unsettled',
      ],
    },
    {
      category: 'Vulnerable & Remorseful',
      words: [
        'Ashamed',
        'chagrined',
        'embarrassed',
        'flustered',
        'guilty',
        'mortified',
        'regretful',
        'remorseful',
        'self-conscious',
      ],
    },
    {
      category: 'Fatigued & Depleted',
      words: [
        'Burned out',
        'depleted',
        'drained',
        'exhausted',
        'lethargic',
        'listless',
        'sleepy',
        'tired',
        'weary',
      ],
    },
    {
      category: 'Tense & Agitated',
      words: [
        'Agitated',
        'cranky',
        'distressed',
        'edgy',
        'fidgety',
        'frazzled',
        'irritable',
        'restless',
        'stressed',
        'uptight',
      ],
    },
  ] satisfies VocabularyGroup[],
  fauxFeelingsIntro:
    'Words that describe what you think someone else is doing to you (such as "I feel ignored" or "I feel attacked") are evaluations disguised as feelings. Translating them into pure feelings and underlying needs keeps conversations open rather than triggering defensiveness.',
  fauxFeelingsTable: [
    {
      fauxFeeling: 'Abandoned / Rejected',
      trueFeelings: 'Hurt, scared, lonely, sad',
      unmetNeeds: 'Connection, reassurance, belonging, inclusion',
    },
    {
      fauxFeeling: 'Attacked / Criticized',
      trueFeelings: 'Scared, anxious, tense, hurt',
      unmetNeeds: 'Emotional safety, respect, understanding',
    },
    {
      fauxFeeling: 'Dismissed / Invalidated',
      trueFeelings: 'Frustrated, sad, discouraged',
      unmetNeeds: 'Empathy, mutuality, to be heard and seen',
    },
    {
      fauxFeeling: 'Ignored / Unimportant',
      trueFeelings: 'Lonely, sad, uneasy',
      unmetNeeds: 'Connection, consideration, mattering',
    },
    {
      fauxFeeling: 'Manipulated / Pressured',
      trueFeelings: 'Resentful, frustrated, uneasy, guarded',
      unmetNeeds: 'Autonomy, choice, freedom, trust',
    },
    {
      fauxFeeling: 'Misunderstood',
      trueFeelings: 'Frustrated, anxious, lonely',
      unmetNeeds: 'Clarity, understanding, empathy',
    },
    {
      fauxFeeling: 'Taken for Granted',
      trueFeelings: 'Disappointed, tired, resentful',
      unmetNeeds: 'Appreciation, reciprocity, mutual care',
    },
    {
      fauxFeeling: 'Unappreciated',
      trueFeelings: 'Sad, discouraged, heavy-hearted',
      unmetNeeds: 'Appreciation, acknowledgment, recognition',
    },
  ] satisfies FauxFeelingRow[],
  universalNeeds: [
    {
      category: 'Connection & Belonging',
      words: [
        'Acceptance',
        'affection',
        'appreciation',
        'belonging',
        'closeness',
        'communication',
        'community',
        'companionship',
        'compassion',
        'consideration',
        'consistency',
        'empathy',
        'inclusion',
        'intimacy',
        'love',
        'mutuality',
        'nurturing',
        'respect',
        'support',
        'trust',
        'understanding',
        'warmth',
      ],
    },
    {
      category: 'Autonomy & Agency',
      words: [
        'Choice',
        'freedom',
        'independence',
        'self-determination',
        'space',
        'spontaneity',
        'sovereignty',
      ],
    },
    {
      category: 'Safety & Stability',
      words: [
        'Continuity',
        'emotional safety',
        'predictability',
        'protection',
        'reassurance',
        'security',
        'stability',
        'steadiness',
      ],
    },
    {
      category: 'Honesty & Integrity',
      words: [
        'Authenticity',
        'candor',
        'clarity',
        'congruence',
        'honesty',
        'integrity',
        'self-responsibility',
        'transparency',
      ],
    },
    {
      category: 'Physical Well-Being',
      words: [
        'Air',
        'food',
        'hydration',
        'movement and exercise',
        'physical comfort',
        'rest and sleep',
        'shelter',
        'touch',
      ],
    },
    {
      category: 'Peace & Ease',
      words: [
        'Balance',
        'beauty',
        'calm',
        'ease',
        'harmony',
        'order',
        'peace',
        'quiet',
        'spaciousness',
      ],
    },
    {
      category: 'Meaning & Growth',
      words: [
        'Challenge',
        'competence',
        'contribution',
        'creativity',
        'discovery',
        'growth',
        'learning',
        'purpose',
        'self-expression',
      ],
    },
    {
      category: 'Play & Joy',
      words: [
        'Adventure',
        'celebration',
        'humor',
        'joy',
        'lightness',
        'play',
        'relaxation',
        'stimulation',
      ],
    },
  ] satisfies VocabularyGroup[],
};
