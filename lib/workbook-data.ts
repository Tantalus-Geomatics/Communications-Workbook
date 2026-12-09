import type {
  CoreMicroSkill,
  LifeFocusArea,
  PracticeTierInfo,
  QuickReferenceData,
} from './workbook-types';

export const WORKBOOK_INTRO = {
  title: 'Unified Communication Mastery & Deliberate Practice Workbook (V3)',
  synthesisSubtitle:
    'Synthesis: Nonviolent Communication (NVC) + Dale Carnegie + Chris Voss',
  focusAreasSubtitle:
    'Life Focus Areas: Conflict Resolution | Personal & Social Connections | Client & Business Relationships',
  lead: 'Lasting change in how we communicate comes from deliberate, low-stakes repetition rather than trying to force new habits in the middle of a high-stress moment. This V3 system unifies Marshall Rosenberg’s Nonviolent Communication (NVC), Dale Carnegie’s relational warmth, and Chris Voss’s tactical negotiation across Conflict Resolution, Personal & Social Connections, and Client & Business Relationships.',
  sections: [
    {
      label: 'Section 1 — Unified V3 Reference Sheet',
      description:
        'Master the 4-Step Real-Time Loop, the 8 Unified Micro-Skills across all 3 Focus Areas, the Dale Carnegie & Chris Voss Playbooks, Reciprocity Cues, and Feelings/Needs Vocabulary.',
    },
    {
      label: 'Section 2 — Daily Practice & Somatic Log',
      description:
        'Track sleep, digestive comfort, evening eating cut-offs, schedule anchor adherence, multi-focus Morning Intentions, Tiers 1–4 reps, and your Evening Debrief.',
    },
    {
      label: 'Section 3 — History, Analytics & 5-Min Weekly Plan',
      description:
        'Batch-import past daily logs, inspect sleep/GI/energy & eating cut-off correlations, track skill usage, and complete a focused 5-minute weekly reflection & accountability plan.',
    },
  ],
};

export const CORE_MICRO_SKILLS: CoreMicroSkill[] = [
  {
    id: 'skill-1',
    number: 1,
    name: 'Somatic & Tone Catching',
    pillar: 'conflict',
    tagline: 'The Circuit Breaker',
    fullHeading: 'Skill 1: Somatic & Tone Catching (The Circuit Breaker)',
    quickCue:
      'Pause 3–5 seconds on jaw/chest tightness; drop shoulders and switch to the Late-Night FM DJ Voice (15% slower, downward inflection).',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Reactivity begins in the body before it reaches your voice. Catching physical cues (jaw clenching, sighing, urge to interrupt) lets you pause and choose connection over defensiveness.',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Begin in a friendly way & Avoid arguments. A calm, welcoming tone prevents the other person’s pride from locking into combat mode.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'Late-Night FM DJ Voice (deep, slow, soothing, downward-inflecting voice that triggers neurochemical safety) + Dynamic Silence (pausing 3–5 seconds instead of filling dead air).',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'When receiving unexpected criticism or feeling misunderstood',
          reactiveDefault:
            'Jaw tightens; interrupting immediately with a clipped tone: "That\'s not what I meant at all—you\'re twisting my words."',
          unifiedConstructive:
            '(Pause 3s, drop shoulders, lower vocal pace 15%) "Let me slow down for a second—I care about this conversation and want to make sure I\'m actually hearing you."',
        },
      ],
      personal: [
        {
          scenario: 'Feeling rushed or hovered over in a shared space',
          reactiveDefault:
            'Feeling rushed or hovered over in a shared space (e.g., woodshop or group dinner) and muttering or giving short, irritated one-word replies.',
          unifiedConstructive:
            '(Catch jaw tension, unclench, offer an easy smile) "Hey [Name], I\'m just dialing in this setup—give me two minutes to finish this pass and it\'s all yours."',
        },
      ],
      business: [
        {
          scenario: 'Site security pushback or a client questioning a quote',
          reactiveDefault:
            'Getting short with a skeptical site security guard or firing off a rushed email when a client questions a quote.',
          unifiedConstructive:
            '(FM DJ Voice, warm smile, use name) "Hey [Name], appreciate you keeping the site tight today. Let\'s figure out what you need from me to get this sorted cleanly."',
        },
      ],
    },
    howToApply: [
      'Spot your top three physical cues early: jaw clenching, shallow breathing, or tongue pressing the roof of your mouth.',
      'Exhale slowly for 3 seconds and apply Dynamic Silence before answering.',
      'Speak 15% slower with a warm smile or calm downward FM DJ inflection.',
    ],
  },
  {
    id: 'skill-2',
    number: 2,
    name: 'Observation Without Evaluation',
    pillar: 'conflict',
    tagline: 'Separating Facts From Stories',
    fullHeading: 'Skill 2: Observation Without Evaluation',
    quickCue:
      'State only video-camera facts (no "always/never" or motive labels) and Mirror their last 1–3 critical words with upward curiosity, then pause 3–4 seconds.',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Separate pure video-camera facts (exact words, timestamps, numbers, actions) from evaluations, mind-reading, or character labels ("flaky," "greedy," "negative," "always").',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Don\'t criticize, condemn, or complain & Never say "You\'re wrong." Labels attack dignity and guarantee self-justification.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'Mirroring (Isopraxism) — Repeat the last 1–3 critical words (or 1–3 key words) with an upward, curious inflection, then go silent so they expand on the facts themselves without feeling interrogated.',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'When someone vents repeatedly about a project',
          reactiveDefault:
            '"You always complain about projects you volunteered for and never see the positive side."',
          unifiedConstructive:
            '(Mirroring first) "Redoing the hardwood floors?" (Pause 3s and let them vent, sticking purely to the specific event rather than a global "always" label.)',
        },
      ],
      personal: [
        {
          scenario: 'Addressing group coordination on a ski tour or outing',
          reactiveDefault:
            '"Why does he always pick a terrible ski line and abandon the group?"',
          unifiedConstructive:
            '"When we split up above the gully without picking a regroup spot first, we ended up traversing two different aspects. Next run, let\'s call a check-in spot at the top of the pitch."',
        },
      ],
      business: [
        {
          scenario: 'Client pushing back on topographic survey quotes',
          reactiveDefault:
            '"You\'re trying to squeeze my topographic survey rates when I\'m already giving you a deal."',
          unifiedConstructive:
            '(Mirror) "Sharper upfront numbers?" (Pause 4s for their explanation) "Looking at the Nov 26 quotes, Garden Place is $1,950 and Westway is $2,150—or $3,900 bundled together."',
        },
      ],
    },
    howToApply: [
      'Pass every observation through the Video Camera Test: exact quotes, dates, numbers, and observable events.',
      'Replace "You always..." or motive accusations with a 1–3 word upward Mirror + 4 seconds of silence.',
      'Stick to timestamped facts rather than global personality judgments.',
    ],
  },
  {
    id: 'skill-3',
    number: 3,
    name: 'Empathy Before Education',
    pillar: 'conflict',
    tagline: 'Tactical Empathy & Validation',
    fullHeading: 'Skill 3: Empathy Before Education',
    quickCue:
      'Lead with Voss Labels ("It sounds like...", "It seems like...", never "I\'m hearing...") and wait for the exhale or "That\'s right" before educating.',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Never offer logic, facts, policy explanations, or your own intent until the other person feels fully heard in their feelings and unmet needs.',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Try honestly to see things from the other person\'s point of view & Be sympathetic with the other person\'s ideas and desires.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'Tactical Empathy & Labeling — Verbalize their unspoken emotion or pressure using "It sounds like...", "It seems like...", or "It looks like..." (never "I\'m hearing that you..."), then stop talking until you earn a "That\'s right."',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'When a symbolic or political comment offends someone at dinner',
          reactiveDefault:
            'Doubling down to re-explain your political or symbolic point when someone at dinner gets offended ("No, what I\'m saying is factually both symbols...").',
          unifiedConstructive:
            '"It sounds like that comparison landed pretty harshly, especially given how much the poppy represents the sacrifices made for our peace. What matters most about that symbolism to you?"',
        },
      ],
      personal: [
        {
          scenario: 'When a friend or parent vents about a frustrating situation',
          reactiveDefault:
            'Jumping straight into problem-solving or dismissing a friend\'s or parent\'s frustration ("It\'s really not a big deal, just tell the manager to...").',
          unifiedConstructive:
            '"It sounds like it\'s been exhausting chasing down basic access details after you already paid the deposit." (Pause and wait for the exhale.)',
        },
      ],
      business: [
        {
          scenario: 'When a builder objects to carrying consultant invoices',
          reactiveDefault:
            'Immediately lecturing a builder on why your surveying overhead costs what it costs.',
          unifiedConstructive:
            '"It sounds like carrying consultant invoices directly on your books creates extra cash-flow and admin headaches." (Pause and wait for "That\'s right.")',
        },
      ],
    },
    howToApply: [
      'Use neutral third-person Labels: "It sounds like...", "It seems like...", or "It looks like..." (avoid "I").',
      'Resist fixing, correcting, or explaining your side until they exhale or confirm "That\'s right."',
      'Ask one curious follow-up ("What matters most about this to you?") before offering facts.',
    ],
  },
  {
    id: 'skill-4',
    number: 4,
    name: 'Early Vulnerable Expression',
    pillar: 'conflict',
    tagline: 'Requests Over Demands',
    fullHeading: 'Skill 4: Early, Vulnerable Expression (Requests Over Demands)',
    quickCue:
      'Voice boundaries within 24h using OFNR + face-saving value framing + Calibrated "How/What" or "No"-oriented questions ("Would it be a problem if...?").',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Voice small discomforts or boundaries within 24 hours using OFNR (Observation + Feeling + Need + Doable Request) rather than collecting grievances or issuing demands.',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Talk in terms of the other person\'s interests, Ask questions instead of giving direct orders, & Let the other person save face.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'Calibrated "How" & "What" Questions (which create collaborative problem-solving and the illusion of control) + "No"-Oriented Questions ("Would it be a problem if...?", which make people feel safe and autonomous).',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Setting phone/drafting focus boundaries cleanly',
          reactiveDefault:
            'Swallowing frustration until snapping, or demanding: "Stop calling me while I\'m working."',
          unifiedConstructive:
            '"When calls come in mid-morning while I\'m drafting, I feel pulled in two directions because I want to actually be present when we talk. Would it be a problem if we saved catch-up calls for after 5:00 PM?"',
        },
      ],
      personal: [
        {
          scenario: 'Protecting a hard time commitment while helping a friend',
          reactiveDefault:
            'Overcommitting to help a friend right before your course starts and sighing irritably in the truck.',
          unifiedConstructive:
            '"I really want to help get everything unloaded, and I need to be inside the makerspace by 6:00 PM so I don\'t miss the tool setup. How can we tackle the heaviest boxes in the next 20 minutes?"',
        },
      ],
      business: [
        {
          scenario: 'Holding fixed survey rates while collaborating on billing structure',
          reactiveDefault:
            'Cave-in discounting on fixed-rate surveys, OR rigid take-it-or-leave-it ultimatums.',
          unifiedConstructive:
            '"Our topo rates reflect the site effort to get Phase 1 right. Since multi-survey builds need fast coordination across excavation, layout, and BCLS certs without waiting on homeowner sign-off each visit, what would make direct billing with Bisla feel comfortable for you?"',
        },
      ],
    },
    howToApply: [
      'Apply the 24-Hour Rule: speak up early while calm, using OFNR (Observation + Feeling + Need + Request).',
      'Replace "Why" or direct demands with Calibrated "How" / "What" questions that hand them the steering wheel.',
      'Frame scheduling or preference requests with "No"-oriented safety ("Would it be a problem if...?").',
    ],
  },
  {
    id: 'skill-5',
    number: 5,
    name: 'Warm Presence & Genuine Curiosity',
    pillar: 'connection',
    tagline: 'Interest Over Performance',
    fullHeading: 'Skill 5: Warm Presence & Genuine Curiosity',
    quickCue:
      'Smile, use their name naturally, ask what lights them up, and pair warm Encouragers ("Oh, no kidding?") with Mirrors and unhurried silence.',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Presence is the purest gift of connection—putting down your internal agenda to tune into what is alive in the person in front of you.',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Become genuinely interested in other people, Smile, Remember that a person\'s name is to that person the sweetest and most important sound in any language, & Be a good listener—encourage others to talk about themselves.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'Encouragers + Mirroring + Unhurried Pacing — Simple, warm vocal nudges ("Oh, no kidding?", "Chetwynd?") paired with relaxed silence that invites people to tell their whole story.',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Meeting a tense acquaintance or council official',
          reactiveDefault:
            'Treating a tense acquaintance or council official like an opponent to debate.',
          unifiedConstructive:
            'Greeting them warmly by name, asking what challenges are top-of-mind in their role right now, and reflecting their perspective for 15 minutes without inserting your own rebuttal.',
        },
      ],
      personal: [
        {
          scenario: 'Social gathering or meeting someone new',
          reactiveDefault:
            'Rapid-fire "resume interviewing" at a dinner party or pivoting every story back to your own work/skiing.',
          unifiedConstructive:
            '"Hey Ben, good to meet you. Learning a total station on the fly for a bridge layout sounds intense—what got you thrown into the deep end on that project?"',
        },
      ],
      business: [
        {
          scenario: 'Interacting with site staff, security, or opening a builder call',
          reactiveDefault:
            'Treating hotel/site staff as invisible obstacles while rushing to set up survey control, or pitching a builder before asking about their year.',
          unifiedConstructive:
            'Using staff names on site ("Morning, Karl—how\'s the week treating you?"), or opening a builder call with: "Before we dive into numbers, Amrit, what does your build pipeline look like heading into 2027?"',
        },
      ],
    },
    howToApply: [
      'Greet everyone individually by name and offer a warm smile before jumping into tasks.',
      'Ask open curiosity prompts about their craft, challenges, or what excites them rather than "resume interviewing."',
      'Use warm 1–2 word Encouragers + Mirrors so they enjoy sharing their whole story.',
    ],
  },
  {
    id: 'skill-6',
    number: 6,
    name: 'Observation-Based Appreciation',
    pillar: 'connection',
    tagline: 'Specific Gratitude & Receiving Cleanly',
    fullHeading: 'Skill 6: Observation-Based Appreciation',
    quickCue:
      'Give specific praise (observed choice + impact + met need) with zero hook; pair with Voss Positive Labels ("It\'s clear how much care...") and receive thanks without deflecting.',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Authentic gratitude names three concrete things: (1) the specific action/choice observed, (2) how it positively impacted you or the group, and (3) the need it met—with zero hook or obligation to reciprocate. (Also includes receiving appreciation cleanly without deflecting.)',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Give honest and sincere appreciation (distinct from cheap flattery) & Make the other person feel important—and do it sincerely.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'High-Impact Positive Labeling — Naming a specific, earned competence or quality ("It\'s clear how much care you put into..."), which deepens trust and lowers social guard.',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'During a difficult closure or feedback conversation',
          reactiveDefault:
            'Focusing 100% on the 10% you disagree on during a difficult closure or feedback conversation.',
          unifiedConstructive:
            '"Before we wrap up, I want you to know how much I appreciated your honesty over the past year—it genuinely pushed me to grow in ways I needed."',
        },
      ],
      personal: [
        {
          scenario: 'Giving specific appreciation without generic flattery',
          reactiveDefault:
            'Generic flattery ("You\'re awesome"), OR reflexively tossing a compliment back the second someone thanks you because receiving praise feels awkward.',
          unifiedConstructive:
            '(Giving) "I love that you built those rolling pins entirely out of salvaged van wood—the grain contrast looks sharp."',
        },
        {
          scenario: 'Receiving a sincere thank-you or compliment cleanly',
          reactiveDefault:
            'Deflecting praise ("Oh it was nothing") or immediately bouncing a rushed compliment back.',
          unifiedConstructive:
            '(Receiving) (Pause, smile warmly) "Thank you, Mia—I\'m really glad we could get it set up smoothly." (Let it land before changing topics.)',
        },
      ],
      business: [
        {
          scenario: 'Opening pricing or follow-up communication with a repeat builder',
          reactiveDefault:
            'Jumping straight into transactional pricing without acknowledging the partnership.',
          unifiedConstructive:
            '"Amrit, I really appreciated how organized things were on Chestnut Ave, and thanks for thinking of us on Garden Place and Westway."',
        },
      ],
    },
    howToApply: [
      'Name the specific action/choice, its positive impact, and the value/care you noticed—never generic flattery.',
      'Drop the hook immediately after delivering a compliment without fishing for one back.',
      'When someone thanks you, pause, smile, and accept it warmly ("Thank you—I\'m glad it helped") before pivoting.',
    ],
  },
  {
    id: 'skill-7',
    number: 7,
    name: 'Playful Banter With an Open Exit',
    pillar: 'connection',
    tagline: 'Lightness + "No"-Oriented Safety',
    fullHeading: 'Skill 7: Playful Banter With an Open Exit',
    quickCue:
      'One playful toss, one pause. Offer low-pressure invitations using "No"-oriented frames ("Would it be a problem if...?" / "Totally fine if your week\'s packed").',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Rooted in Requests Over Demands—playfulness and invitations only feel safe when the other person holds 100% freedom to say "no" or stay casual without guilt, pursuit, or awkwardness.',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'Arouse in the other person an eager want & Leave them feeling lighter than when you arrived.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        '"No"-Oriented Invitations ("Would it be crazy if...?", "Would it be a problem to...?") — Removing pressure by making "no" effortless, which paradoxically makes "yes" safe.',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Releasing group tension after a minor backcountry or team mix-up',
          reactiveDefault:
            'Staying grim and heavy after a minor misunderstanding in a group (e.g., hiking back up a ski pitch frustrated).',
          unifiedConstructive:
            'Light, self-aware humor that releases group tension ("Alright, chalk that hike up to me being a little too powder-hungry"), then moving on cleanly.',
        },
      ],
      personal: [
        {
          scenario: 'Playful observation and zero-pressure coffee/tour invite',
          reactiveDefault:
            'Double-texting, awkwardly editing sent messages, or cornering someone into specific plans ("When are you free this week?").',
          unifiedConstructive:
            '"Biking to the climbing gym in a Squamish downpour? Okay, I see you two don\'t mess around. Hey, I\'ve gotta run, but I\'d love to grab a coffee or tour sometime if you\'re up for it—totally fine if your week\'s packed."',
        },
      ],
      business: [
        {
          scenario: 'Following up on pending schedule confirmation without chasing',
          reactiveDefault:
            'Chasing clients with needy follow-ups ("Just checking in again to see if the owners decided!!").',
          unifiedConstructive:
            '"No rush on Garden Place and Westway—would it be a problem to let me know by tomorrow morning if either owner wants to lock in Thursday or Friday, just so I can plan my crew\'s week?"',
        },
      ],
    },
    howToApply: [
      'Follow "One Toss, One Pause": never escalate banter twice without a clear Green cue.',
      'Tease warmly about strengths, enthusiasm, or shared moments—never poke at insecurities.',
      'Make saying "no" effortless ("Would it be a problem to...?" or "Totally fine if not") so every "yes" is genuine.',
    ],
  },
  {
    id: 'skill-8',
    number: 8,
    name: 'Grounded Confidence',
    pillar: 'connection',
    tagline: 'No Shame Spirals + Accusation Audits',
    fullHeading: 'Skill 8: Grounded Confidence (No Shame Spirals)',
    quickCue:
      'Own slips fast without self-flagellation; use Voss Accusation Audits upfront to disarm awkwardness or pricing friction cleanly.',
    nvcPrinciple: {
      title: 'NVC Core Principle',
      summary:
        'Self-empathy over self-flagellation. When you make a mistake, miss a cue, or hear a "no," refuse to turn the jackal inward ("I\'m an idiot," "Sorry for bothering you"), which forces the other person to soothe you.',
    },
    carnegiePrinciple: {
      title: 'Dale Carnegie Principle',
      summary:
        'If you are wrong, admit it quickly and emphatically. Clean, unashamed ownership disarms frustration instantly and projects high competence.',
    },
    vossTactic: {
      title: 'Chris Voss Tactical Move',
      summary:
        'Accusation Audit — Proactively naming your own slip or the elephant in the room upfront in a calm, matter-of-fact tone so it loses all sting.',
    },
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Owning an interruption or mistake without shame collapse',
          reactiveDefault:
            'Either defending a mistake to protect your ego, OR collapsing into heavy apologies ("I ruined everything, I don\'t know how anyone puts up with me").',
          unifiedConstructive:
            '"Hey, I realized I jumped in and cut you off earlier when I was rushing to get to my class. My bad—I\'m listening now."',
        },
      ],
      personal: [
        {
          scenario: 'Handling unanswered texts or a polite decline calmly',
          reactiveDefault:
            'Panicking over an unanswered WhatsApp/Hinge message, sending a follow-up apology, or feeling rejected by a polite "Yellow" cue.',
          unifiedConstructive:
            'Letting an unanswered message sit in complete peace, or meeting a declined invite with: "Totally fair—hope the house errands go smoothly! Catch you next time."',
        },
      ],
      business: [
        {
          scenario: 'Catching and honoring a quote typo upfront',
          reactiveDefault:
            'Hoping a client doesn\'t notice a quote typo or quietly sliding numbers.',
          unifiedConstructive:
            '(Typo) "Hey Amrit, I caught a $50 typo in Friday\'s follow-up email—the Nov 26 numbers of $1,950, $2,150, and $3,900 bundled are the right ones, so we\'ll honor those."',
        },
        {
          scenario: 'Owning a misplaced contractor site badge cleanly',
          reactiveDefault:
            'Panicking or making excuses when you misplace a site security badge.',
          unifiedConstructive:
            '(Lost Badge) "Morning Karl—I owe you an apology and some extra Saturday paperwork. I misplaced my contractor badge yesterday; what do you need from me to get a replacement issued?"',
        },
      ],
    },
    howToApply: [
      'Audit apologies: apologize cleanly for concrete boundary/task slips, never for initiating warm conversation.',
      'Run an Accusation Audit early when you catch a typo, miss a cue, or deliver firm terms.',
      'Separate a "no" or neutral cue from your self-worth—respond with calm warmth and move forward.',
    ],
  },
];

export const PILLAR_1_SKILLS = CORE_MICRO_SKILLS.filter(
  (s) => s.pillar === 'conflict'
);
export const PILLAR_2_SKILLS = CORE_MICRO_SKILLS.filter(
  (s) => s.pillar === 'connection'
);

export const PRACTICE_TIERS: PracticeTierInfo[] = [
  {
    id: 'tier1',
    tierLabel: 'Tier 1: Solo Rehearsal',
    shortName: 'Solo Rehearsal',
    environment: 'Written & Mental Rehearsal',
    conflictFocus:
      'Rewrite triggers using OFNR; rehearse 10-second curiosity pivots for hot topics.',
    personalFocus:
      'Rehearse observation-based compliments, playful lines, and clean open exits out loud.',
    businessFocus:
      'Script pricing boundaries, accusation audits, labels, and Plan B volume pivots before calls.',
    dailyTitle: 'Tier 1: Solo Rehearsal (Written or Spoken Practice)',
    dailyOpportunityLabel: 'Planned Opportunity / Exercise',
    dailyOpportunityPlaceholder:
      'e.g., Rewrite a trigger in OFNR, rehearse 2 compliments aloud, or script a client accusation audit',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? How did the pacing and phrasing feel in my body?',
  },
  {
    id: 'tier2',
    tierLabel: 'Tier 2: Low-Stakes',
    shortName: 'Low-Stakes',
    environment: 'Everyday Interactions',
    conflictFocus:
      'Catch impatience in lines, traffic, or tool queues; drop shoulders and slow pace 15%.',
    personalFocus:
      'Smile, learn/use names, and ask one curious question with baristas, vendors, or gym peers.',
    businessFocus:
      'Greet site staff, security, and clerks by name; practice warm helpfulness and FM DJ calm.',
    dailyTitle: 'Tier 2: Low-Stakes (Everyday Interactions)',
    dailyOpportunityLabel: 'Planned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Slow pace 15% in queue, use Karl/barista name warmly, or ask one curious question',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? What went well, and what would I adjust?',
  },
  {
    id: 'tier3',
    tierLabel: 'Tier 3: Trusted Circle',
    shortName: 'Trusted Circle',
    environment: 'Friends, Family, Builders & Peers',
    conflictFocus:
      'Offer empathy before education with family/friends; voice small time boundaries early.',
    personalFocus:
      'Ask curious follow-ups, reflect feelings at group/dinners, and receive compliments cleanly.',
    businessFocus:
      'Build peer rapport with builders, referrers, and colleagues; explore their pipeline and challenges.',
    dailyTitle: 'Tier 3: Trusted Circle (Friends, Family, Builders & Peers)',
    dailyOpportunityLabel: 'Planned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Lead with tactical empathy on a family call, receive a compliment cleanly, or ask a builder about 2027 pipeline',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? Did I lead with empathy, curiosity, or clean labeling?',
  },
  {
    id: 'tier4',
    tierLabel: 'Tier 4: High-Stakes',
    shortName: 'High-Stakes',
    environment: 'Active Friction, High-Interest Connection, or Negotiation',
    conflictFocus:
      'De-escalate active friction using Labels + Mirrors; own mistakes cleanly without shame spirals.',
    personalFocus:
      'Express interest or send low-pressure invites with an open exit; honor Yellow/Red cues calmly.',
    businessFocus:
      'Hold fixed-fee pricing floors while negotiating win-win construction terms using Voss "How/What" questions.',
    dailyTitle: 'Tier 4: High-Stakes (Conflict, High-Interest Connection, or Pricing Negotiation)',
    dailyOpportunityLabel: 'Planned or Unplanned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Hold topo pricing floor with Voss "How/What" question, de-escalate friction with a Label, or extend an open-exit invite',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? How cleanly did I regulate my nervous system, mirror/label, or honor cues?',
  },
];

export const QUICK_REFERENCE_DATA: QuickReferenceData = {
  preInteractionReset: {
    title: '30-Second Pre-Interaction Reset',
    duration: '30 Seconds',
    lead: 'Run this three-point check before entering a call, social space, or tense conversation:',
    steps: [
      {
        label: '1. Body',
        detail:
          'Catch jaw tightness, shallow breathing, or tongue pressing the roof of your mouth. Drop shoulders and exhale for 3 seconds.',
      },
      {
        label: '2. Tone & Pace',
        detail:
          'Speak 15% slower using Voss’s Late-Night FM DJ Voice (calm, downward inflection) or warm Carnegie presence. Smile and use their name.',
      },
      {
        label: '3. Intention & Exit',
        detail:
          'Aim for warm curiosity, tactical empathy, or clarity—and stay 100% okay with a Green, Yellow, or Red response.',
      },
    ],
  },
  realTimeLoop: [
    {
      stepNumber: 1,
      title: 'REGULATE',
      subtitle: 'Somatic 3-Count + FM DJ Voice + Smile/Name',
      bullets: [
        {
          label: 'Body',
          detail:
            'Catch jaw tightness, shallow breathing, or tongue pressing the roof of your mouth. Drop shoulders, exhale for 3 seconds.',
        },
        {
          label: 'Delivery',
          detail:
            'Speak 15% slower using Voss’s Late-Night FM DJ Voice (calm, downward inflection) or warm, unhurried Carnegie presence. Use their name naturally.',
        },
      ],
    },
    {
      stepNumber: 2,
      title: 'LABEL & MIRROR',
      subtitle: 'Tactical Empathy + Dynamic Silence',
      bullets: [
        {
          label: 'Mirror',
          detail:
            'Repeat the last 1–3 critical words they said with gentle, upward curiosity, then pause in silence for 3–4 seconds.',
        },
        {
          label: 'Label',
          detail:
            'Name their observable emotion, constraint, or dynamic without using "I" ("It sounds like...", "It seems like...", "It looks like...") and wait for "That\'s right."',
        },
      ],
    },
    {
      stepNumber: 3,
      title: 'EXPRESS CLEANLY',
      subtitle: 'OFNR + Face-Saving Value Framing',
      bullets: [
        {
          label: 'NVC Core',
          detail:
            'State video-camera Observations (no evaluations), your true Feelings/Needs (or business realities), and frame boundaries around how they benefit the other person’s schedule, clarity, or autonomy (Carnegie).',
        },
      ],
    },
    {
      stepNumber: 4,
      title: 'CALIBRATE & INVITE',
      subtitle: '"How/What" Questions or Open Exit',
      bullets: [
        {
          label: 'Business/Conflict',
          detail:
            'Hand them the steering wheel with calibrated "How" or "What" questions ("What makes this comfortable for you?", "How can we structure this so...").',
        },
        {
          label: 'Social/Scheduling',
          detail:
            'Offer "No"-oriented or Open-Exit invitations ("Would it be a problem if...?", "Totally fine if your week is packed").',
        },
      ],
    },
  ],
  carnegiePlaybook: [
    {
      id: 'carnegie-fundamental',
      title: 'Fundamental Techniques in Handling People',
      items: [
        {
          principle: 'Don’t criticize, condemn, or complain.',
          note: 'Criticism is futile and puts people on the defensive.',
        },
        {
          principle: 'Give honest and sincere appreciation.',
          note: 'Be "hearty in your approbation and lavish in your praise"—specifically and truthfully.',
        },
        {
          principle: 'Arouse in the other person an eager want.',
          note: 'Frame boundaries and requests in terms of their goals, schedule, and headaches.',
        },
      ],
    },
    {
      id: 'carnegie-warmth',
      title: 'Six Ways to Make People Like You (Build Instant Warmth)',
      items: [
        {
          principle: 'Become genuinely interested in other people.',
          note: 'Shift from trying to be interesting to being interested.',
        },
        {
          principle: 'Smile.',
          note: 'Signals safety before you say a word.',
        },
        {
          principle: 'Remember and use names.',
          note: 'A person’s name is to that person the sweetest sound; greet groups individually by name and repeat new names naturally.',
        },
        {
          principle: 'Be a good listener.',
          note: 'Encourage others to talk about themselves and their craft.',
        },
        {
          principle: 'Talk in terms of the other person’s interests.',
          note: 'Connect topics to what genuinely excites or matters to them.',
        },
        {
          principle: 'Make the other person feel important—and do it sincerely.',
          note: 'Spot real care, craft, or effort and acknowledge it without agenda.',
        },
      ],
    },
    {
      id: 'carnegie-win-change',
      title: 'Winning People Over & Leadership Without Resentment',
      items: [
        {
          principle: 'The only way to get the best of an argument is to avoid it.',
          note: 'Drop "right-fighting" on hot topics within 10 seconds.',
        },
        {
          principle: 'Show respect for the other person’s opinions. Never say, "You’re wrong."',
          note: 'Protect pride and invite dialogue instead of defensiveness.',
        },
        {
          principle: 'If you are wrong, admit it quickly and emphatically.',
          note: 'Say everything critical about yourself before the other person has a chance to.',
        },
        {
          principle: 'Begin in a friendly way.',
          note: 'Warmth opens doors that force slams shut.',
        },
        {
          principle: 'Let the other person do a great deal of the talking.',
          note: 'Listen for their core needs and constraints first.',
        },
        {
          principle: 'Let the other person save face.',
          note: 'Never corner someone publicly or gloat.',
        },
        {
          principle: 'Ask questions instead of giving direct orders.',
          note: 'Questions preserve dignity and invite collaborative ownership.',
        },
      ],
    },
  ],
  vossTacticalGuide: [
    {
      tool: 'Late-Night FM DJ Voice',
      execution:
        'Slow pace by 15%, lower pitch slightly, inflect downward at the end of sentences. Use for boundaries and de-escalation.',
      phrasingCue:
        '"Our topographic survey rates are fixed per site based on field and drafting scope."',
    },
    {
      tool: 'Mirroring',
      execution:
        'Repeat the last 1–3 critical words with an upward, curious lilt, then stay silent for 4 seconds.',
      phrasingCue:
        'Client: "We\'re getting killed on consultant costs." → You: "Killed on consultant costs?" (Silence)',
    },
    {
      tool: 'Tactical Labeling',
      execution:
        'Name their emotion, constraint, or priority neutrally. Never use the word "I" (which triggers defensiveness).',
      phrasingCue:
        '"It sounds like..." / "It seems like..." / "It looks like..." + (Pause)',
    },
    {
      tool: 'Accusation Audit',
      execution:
        'List the worst things they might think or feel about your position before they can say them.',
      phrasingCue:
        '"You might feel like I\'m being rigid on the upfront topo number..."',
    },
    {
      tool: 'Aiming for "That\'s Right"',
      execution:
        'Summarize their world/problem so accurately they say "That\'s right" (breakthrough). Beware "You\'re right" (brush-off to make you stop talking).',
      phrasingCue:
        '"So keeping upfront design costs lean while avoiding layout delays on site is the main priority."',
    },
    {
      tool: 'Calibrated "How / What" Questions',
      execution:
        'Open-ended questions starting with How or What (avoid Why, which sounds accusatory). Invites them to solve your constraint.',
      phrasingCue:
        '"What would make direct billing comfortable?" / "How can we structure construction savings so the overall build numbers work?"',
    },
    {
      tool: '"No"-Oriented Questions',
      execution:
        'Frame check-ins so saying "No" agrees with you and protects their sense of autonomy.',
      phrasingCue:
        '"Would it be a problem to confirm by tomorrow morning?" / "Is it a bad idea to unlock the discount at 3 builds?"',
    },
    {
      tool: 'Threshold / Volume Pivot',
      execution:
        'Never discount upfront for a promise of future volume. Trade upfront certainty (direct billing) or proven volume (threshold unlock) for rate reductions.',
      phrasingCue:
        '"Once we complete 3 builds together in 12 months, that unlocks the $175/$150 construction rates for every subsequent build."',
    },
  ],
  safetyReciprocityCues: [
    {
      level: 'Green',
      subtitle: 'Engaged',
      signals:
        'Relaxed posture angled toward you; sustained eye contact & genuine smile; asking questions back; laughing/bantering; extending the thread.',
      meaning:
        'Comfortable, engaged, and open to continued rapport or collaboration.',
      action:
        'Stay unhurried. Safe to share observation-based appreciation, playful banter, calibrated discovery questions, or a low-pressure invite.',
    },
    {
      level: 'Yellow',
      subtitle: 'Neutral / Polite',
      signals:
        'Polite but brief replies; body angled away; checking phone/watch/clipboard; neutral nod without adding to the thread; delayed/brief text.',
      meaning:
        'Busy, tired, distracted, skeptical, or keeping things purely polite/transactional.',
      action:
        'Do not escalate or chase. Drop banter or persuasion, keep energy warm and concise, and offer a clean, friendly wrap-up.',
    },
    {
      level: 'Red',
      subtitle: 'Boundary / Exit',
      signals:
        'Stepping back; closed posture; clipped one-word answers; avoiding eye contact; explicitly stating they are busy, need space, or aren\'t interested.',
      meaning: 'Clear boundary, overload, or mismatch.',
      action:
        'Exit immediately with grace. Honor the first "no" with zero defensiveness, zero self-deprecation, and zero follow-up messages.',
    },
  ],
  practiceTiers: PRACTICE_TIERS,
  feelingsAndNeeds: {
    heading: 'NVC Vocabulary: Feelings, Faux Feelings & Universal Needs',
    formula:
      '"When [Pure Video-Camera Observation], I feel [True Feeling] because I need/value [Universal Need]. Would you be willing to / How can we [Clear, Doable Request]?"',
    feelingsMet: [
      {
        category: 'Peaceful & Grounded',
        words: [
          'Calm',
          'centered',
          'comfortable',
          'content',
          'fulfilled',
          'relaxed',
          'relieved',
          'secure',
          'steady',
          'tranquil',
        ],
      },
      {
        category: 'Affectionate & Warm',
        words: [
          'Appreciative',
          'compassionate',
          'friendly',
          'grateful',
          'open-hearted',
          'tender',
          'warm',
        ],
      },
      {
        category: 'Engaged & Energized',
        words: [
          'Curious',
          'delighted',
          'eager',
          'encouraged',
          'fascinated',
          'hopeful',
          'inspired',
          'interested',
          'playful',
          'invigorated',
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
        ],
      },
    ],
    feelingsUnmet: [
      {
        category: 'Tense & Agitated',
        words: [
          'Agitated',
          'edgy',
          'frazzled',
          'irritable',
          'overwhelmed',
          'restless',
          'stressed',
          'tense',
        ],
      },
      {
        category: 'Angry & Frustrated (Alarm-Bell Feelings)',
        note: 'In NVC, anger is a secondary alarm bell pointing to an evaluation + an underlying vulnerable feeling like hurt, fear, or powerlessness.',
        words: [
          'Annoyed',
          'exasperated',
          'frustrated',
          'impatient',
          'irked',
          'resentful',
        ],
      },
      {
        category: 'Afraid & Anxious',
        words: [
          'Apprehensive',
          'guarded',
          'insecure',
          'nervous',
          'scared',
          'uneasy',
          'vulnerable',
          'worried',
        ],
      },
      {
        category: 'Sad & Heavy',
        words: [
          'Disappointed',
          'discouraged',
          'disheartened',
          'grief-stricken',
          'heavy-hearted',
          'lonely',
          'sad',
        ],
      },
      {
        category: 'Fatigued & Disconnected',
        words: [
          'Burned out',
          'depleted',
          'detached',
          'drained',
          'exhausted',
          'flat',
          'numb',
          'weary',
        ],
      },
    ],
    fauxFeelingsIntro:
      'Words that describe what you think someone else is doing to you (evaluations disguised as feelings) trigger defensiveness. Translate them into pure feelings and underlying needs to keep conversations open.',
    fauxFeelingsTable: [
      {
        fauxFeeling: 'Angry (Secondary Alarm Bell)',
        trueFeelings: 'Hurt, scared, powerless, frustrated, overwhelmed',
        unmetNeeds: 'Respect, autonomy, fairness, predictability, to be heard',
      },
      {
        fauxFeeling: 'Disrespected / Mistreated',
        trueFeelings: 'Hurt, frustrated, tense, sad, guarded',
        unmetNeeds: 'Respect, consideration, fairness, mutuality, acknowledgment',
      },
      {
        fauxFeeling: 'Rushed / Hovered Over',
        trueFeelings: 'Tense, anxious, annoyed, irritable',
        unmetNeeds: 'Space, autonomy, unhurried safety, patience, competence',
      },
      {
        fauxFeeling: 'Dismissed / Invalidated',
        trueFeelings: 'Frustrated, sad, discouraged, lonely',
        unmetNeeds: 'Empathy, mutuality, understanding, to be seen and heard',
      },
      {
        fauxFeeling: 'Attacked / Misunderstood',
        trueFeelings: 'Scared, anxious, guarded, hurt, confused',
        unmetNeeds: 'Emotional safety, clarity, fairness, non-judgment',
      },
      {
        fauxFeeling: 'Taken for Granted / Used',
        trueFeelings: 'Resentful, tired, disappointed, heavy-hearted',
        unmetNeeds: 'Reciprocity, appreciation, fairness, partnership',
      },
      {
        fauxFeeling: 'Abandoned / Excluded',
        trueFeelings: 'Hurt, lonely, sad, insecure',
        unmetNeeds: 'Inclusion, belonging, connection, consistency, reassurance',
      },
      {
        fauxFeeling: 'Pressured / Cornered',
        trueFeelings: 'Uneasy, resentful, guarded, tense',
        unmetNeeds: 'Choice, autonomy, freedom, open exit, trust',
      },
    ],
    universalNeeds: [
      {
        category: 'Autonomy & Space',
        words: [
          'Choice',
          'freedom',
          'independence',
          'self-determination',
          'space',
          'unhurried pacing',
        ],
      },
      {
        category: 'Connection & Warmth',
        words: [
          'Acceptance',
          'appreciation',
          'belonging',
          'closeness',
          'community',
          'companionship',
          'empathy',
          'inclusion',
          'mutuality',
          'respect',
          'trust',
          'understanding',
        ],
      },
      {
        category: 'Safety & Predictability',
        words: [
          'Clarity',
          'consistency',
          'emotional safety',
          'order',
          'predictability',
          'reassurance',
          'stability',
          'steadiness',
        ],
      },
      {
        category: 'Integrity & Agency',
        words: [
          'Authenticity',
          'competence',
          'contribution',
          'fairness',
          'growth',
          'honesty',
          'purpose',
          'reciprocity',
          'self-responsibility',
        ],
      },
      {
        category: 'Physical Bandwidth (PLEASE)',
        words: [
          'Rest/sleep',
          'digestive comfort',
          'nourishing food',
          'movement/exercise',
          'quiet',
          'recovery',
        ],
      },
    ],
  },
};

export const SAFETY_RECIPROCITY_GUIDE = {
  heading: 'Safety & Reciprocity Calibration Guide',
  intro:
    'Use this real-time cue guide to take the guesswork out of reading comfort and interest—prioritizing emotional safety and effortless choice at every step.',
  cues: QUICK_REFERENCE_DATA.safetyReciprocityCues,
  mindfulnessCheck: QUICK_REFERENCE_DATA.preInteractionReset,
};

export const FEELINGS_AND_NEEDS_ADDENDUM = QUICK_REFERENCE_DATA.feelingsAndNeeds;

export const THREE_FOCUS_POCKET_SCRIPTS: Record<
  LifeFocusArea,
  Array<{ title: string; cue: string; script: string }>
> = {
  conflict: [
    {
      title: 'Pause & Slow Down (FM DJ Circuit Breaker)',
      cue: 'When jaw/chest tightens or voice speeds up',
      script:
        '"Let me slow down for a second—I care about this conversation and want to make sure I\'m actually hearing you."',
    },
    {
      title: 'Label & Validate Before Educating',
      cue: 'When someone feels offended, hurt, or unheard',
      script:
        '"It sounds like that landed pretty harshly, and fairness/respect really matters to you here. Help me understand what matters most about this to you?"',
    },
    {
      title: '24-Hour OFNR Boundary + "No"-Oriented Question',
      cue: 'Before small friction turns into stored resentment',
      script:
        '"When calls come in mid-morning while I\'m drafting, I feel pulled in two directions because I want to be present. Would it be a problem if we saved catch-up calls for after 5:00 PM?"',
    },
    {
      title: 'Own a Slip Without Shame Spiral',
      cue: 'Carnegie quick admission + grounded steadiness',
      script:
        '"Hey, I realized I jumped in and cut you off earlier when I was rushing. My bad—I\'m listening now."',
    },
  ],
  personal: [
    {
      title: 'Warm Curiosity Opener (No Interviewing)',
      cue: 'Use their name + follow what lights them up',
      script:
        '"Hey [Name], good to meet you. Learning a total station on the fly for a bridge layout sounds intense—what got you thrown into the deep end on that project?"',
    },
    {
      title: 'Observation-Based Compliment (Zero Hook)',
      cue: 'Notice a specific choice or energy; let it land',
      script:
        '"I love that you built those rolling pins entirely out of salvaged van wood—the grain contrast looks sharp."',
    },
    {
      title: 'Receive Praise Cleanly (No Deflecting)',
      cue: 'Pause, smile warmly, accept before pivoting',
      script:
        '"Thank you, [Name]—I\'m really glad we could get it set up smoothly."',
    },
    {
      title: 'Playful Banter + Open-Exit Invite',
      cue: 'One toss, one pause; 100% freedom to say no',
      script:
        '"Biking to the gym in a Squamish downpour? Okay, I see you don\'t mess around. Hey, I\'ve gotta run, but I\'d love to grab coffee sometime if you\'re up for it—totally fine if your week\'s packed."',
    },
  ],
  business: [
    {
      title: 'Site Rapport & Pipeline Opener',
      cue: 'Use names on site; ask about their year before pitching',
      script:
        '"Before we dive into numbers, [Name], what does your build pipeline look like heading into 2027?"',
    },
    {
      title: 'Hold Pricing Floor + Calibrated "How/What" Question',
      cue: 'FM DJ Voice + Voss Tactical Empathy + collaborative steering',
      script:
        '"It sounds like carrying consultant invoices directly creates extra cash-flow headaches. Our topo rates reflect the site effort to get Phase 1 right—what would make direct billing comfortable for you?"',
    },
    {
      title: 'Threshold / Volume Pivot (No Unproven Discounts)',
      cue: 'Trade proven milestone volume for construction rate tiers',
      script:
        '"Once we complete 3 builds together in 12 months, that unlocks the $175/$150 construction rates for every subsequent build."',
    },
    {
      title: '"No"-Oriented Schedule Check + Clean Typo Audit',
      cue: 'Zero needy chasing; upfront Accusation Audit on errors',
      script:
        '"No rush—would it be a problem to let me know by tomorrow morning if either owner wants Thursday or Friday, just so I can plan my crew\'s week?"',
    },
  ],
};
