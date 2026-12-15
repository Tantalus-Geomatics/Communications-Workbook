import type {
  CoreMicroSkill,
  LifeFocusArea,
  PracticeTierInfo,
  QuickReferenceData,
} from './workbook-types';

export const WORKBOOK_INTRO = {
  title: 'Unified Communication Mastery Reference Sheet (V4)',
  focusAreasSubtitle:
    'Life Focus Areas: Conflict Resolution | Personal & Social Connections | Client & Business Relationships',
  lead: 'Lasting change in how we communicate comes from deliberate, low-stakes repetition rather than forcing new habits in the middle of a high-stress moment. This unified workbook pairs somatic awareness, clean emotional literacy, relational warmth, and calm boundary-setting across Conflict Resolution, Personal & Social Connections, and Client & Business Relationships.',
  sections: [
    {
      label: 'Section 1 — Operational Playbook & 8 Unified Skills',
      description:
        'Use the 30-Second Reset, 4-Step Real-Time Interaction Loop, Reciprocity Cues, all 8 Skills with 5 structured layers, Cheat Sheets A & B, and the complete Feelings & Needs Literacy Guide.',
    },
    {
      label: 'Section 2 — Daily Practice, Somatic & Phone Log',
      description:
        'Track sleep, digestive comfort, eating cut-offs, schedule anchors, daily phone use hours with 7-day rolling averages, Morning Intentions, Tiers 1–4 reps, and your Evening Debrief.',
    },
    {
      label: 'Section 3 — History, Analytics & 5-Min Weekly Plan',
      description:
        'Batch-import past daily logs, inspect sleep/GI/energy, eating cut-off correlations, and daily/weekly phone-use trends, then lock in your 5-minute weekly accountability plan.',
    },
  ],
};

export const CORE_MICRO_SKILLS: CoreMicroSkill[] = [
  {
    id: 'skill-1',
    number: 1,
    name: 'Somatic & Tone Catching',
    pillar: 'conflict',
    tagline:
      'Catch physical activation early so your nervous system and vocal tone signal safety rather than combat.',
    fullHeading: 'Skill 1: Somatic & Tone Catching',
    quickCue:
      'Unclench jaw, drop shoulders, exhale 3–4s, slow speaking speed by ~15% with a warm or calm downward-inflecting tone, and leave 3–4s of intentional silence.',
    corePrinciples: [
      'Emotional reactivity registers in the body (jaw, chest, gut, vocal speed) seconds before defensive words leave your mouth.',
      'People react primarily to your tone, cadence, and facial tension before processing the logic of your sentences.',
      'Pausing to regulate protects dignity on both sides and prevents minor friction from escalating into pride battles.',
    ],
    tacticalMoves: [
      {
        title: 'Physical Circuit Breaker',
        summary:
          'The moment you feel an urge to interrupt, correct, or sigh, drop your shoulders and exhale slowly for 3–4 seconds.',
      },
      {
        title: 'Slow, Downward-Inflecting Voice',
        summary:
          'Drop speaking speed by ~15%, lower vocal tension, and let pitch fall calmly at the end of sentences when stating boundaries or de-escalating.',
      },
      {
        title: 'Intentional Silence',
        summary:
          'Leave a 3–4 second pause after the other person finishes (or after you ask a question) instead of filling dead air.',
      },
      {
        title: 'Channel Shift',
        summary:
          'Move emotionally charged or easily misread topics off text/email onto a scheduled voice or in-person chat.',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Unexpected criticism or feeling interrupted/misunderstood',
          reactiveDefault:
            'Jaw tightens; cutting in mid-sentence with an edge: "That\'s not what I said—you\'re completely twisting my point."',
          unifiedConstructive:
            '(Pause 3s, unclench jaw, slow pace 15%) "Let me slow down for a second—this matters to me, and I want to make sure I actually hear what you\'re saying."',
        },
      ],
      personal: [
        {
          scenario: 'Feeling crowded or rushed in a shared space',
          reactiveDefault:
            'Feeling crowded or rushed in a shared kitchen or group activity and giving clipped, irritated one-word answers.',
          unifiedConstructive:
            '(Drop shoulders, offer an easy smile) "Hey Sam, I\'m right in the middle of this step—give me two minutes to clear the counter and it\'s all yours."',
        },
      ],
      business: [
        {
          scenario: 'Invoice question or gatekeeper credential check',
          reactiveDefault:
            'Firing off a terse reply when a client questions an invoice, or getting short with a gatekeeper checking credentials.',
          unifiedConstructive:
            '(Calm downward cadence, warm nod, use name) "Appreciate you double-checking everything, Jordan. Let\'s look at what you need from me so we can get this squared away."',
        },
      ],
    },
    howToApply: [
      'Identify your top two early body alarms (e.g., tight jaw, heat in chest, fast typing, urge to explain) and treat them as a mandatory 3-second pause cue.',
      'Practice dropping your speaking speed by 15% during routine errands so calm pacing feels natural under stress.',
      'If an incoming text or email spikes your heart rate, draft nothing for 20 minutes—or reply warmly to set a time to talk live.',
    ],
    commonPitfalls: [
      {
        title: 'Icy / Robotic Detachment',
        description:
          'Over-correcting anger into a flat, cold monotone that reads as stonewalling or superiority; pair slow pacing with genuine warmth.',
      },
      {
        title: 'Suppressing Instead of Regulating',
        description:
          'Clamping down on irritation silently until it leaks out later as sarcasm, sighing, or abrupt withdrawal.',
      },
      {
        title: 'Text-Thread Escalation',
        description:
          'Trying to resolve tone-sensitive disagreements via rapid-fire messaging where vocal warmth is invisible.',
      },
    ],
  },
  {
    id: 'skill-2',
    number: 2,
    name: 'Observation Without Evaluation',
    pillar: 'conflict',
    tagline:
      'Anchor conversations in clear, camera-verifiable facts rather than judgments, exaggerations, or mind-reading.',
    fullHeading: 'Skill 2: Observation Without Evaluation',
    quickCue:
      'Pass the Video-Camera Test (who, what, when—zero "always/never" or motive labels) and echo their last 1–3 critical words upward, then pause 3–4s.',
    corePrinciples: [
      'Blending facts with character evaluations ("inconsiderate," "unreasonable," "sloppy") triggers instant defensiveness and self-justification.',
      'Global generalizations ("always," "never," "every time") give the other person an easy target to argue against instead of addressing the real issue.',
      'Stating clean, specific observations invites curiosity and collaborative problem-solving.',
    ],
    tacticalMoves: [
      {
        title: 'Video-Camera Test',
        summary:
          'Describe only what a camera or microphone could record—exact timestamps, agreed dates, specific words spoken, or concrete actions.',
      },
      {
        title: 'Key-Word Reflection (1–3 Word Echo)',
        summary:
          'Repeat the other person\'s last 1–3 critical words with a gentle, curious upward inflection, then pause 3–4 seconds so they clarify the facts themselves without feeling interrogated.',
      },
      {
        title: 'Specific Event Anchoring',
        summary:
          'Replace "You\'re being..." with "Yesterday when [specific event happened]..." or "Looking at Tuesday\'s project outline..."',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Addressing an unfinished shared errand or household plan',
          reactiveDefault:
            '"You never follow through on household plans and always leave me picking up the slack."',
          unifiedConstructive:
            '"We talked on Thursday about splitting the weekend errands, and the grocery run hasn\'t happened yet. Can we look at how to divide the rest of today?"',
        },
      ],
      personal: [
        {
          scenario: 'Addressing lateness to a group reservation',
          reactiveDefault:
            '"Why is he so flaky with group plans?" (or telling a friend: "It seems like you don\'t care about showing up on time.")',
          unifiedConstructive:
            '(Echoing first) "Caught behind a late meeting?" (Pause 3s) "When arrivals run 30 minutes past our meetup time without a heads-up, we miss our reservation window."',
        },
      ],
      business: [
        {
          scenario: 'Client requesting out-of-scope revisions',
          reactiveDefault:
            '"You\'re trying to squeeze free extra revisions out of us beyond what you\'re paying for."',
          unifiedConstructive:
            '(Echo) "Two additional layout options?" (Pause 4s) "Looking at our signed scope from May 10, the package covers two revision rounds, which we completed Tuesday."',
        },
      ],
    },
    howToApply: [
      'Before raising an issue, strip out all adjectives that judge intent or character, leaving only who, what, and when.',
      'When someone makes a vague or sweeping complaint, echo their 1–3 key words warmly and wait for them to supply concrete details.',
      'Audit written emails and texts for absolutes (always, never, obviously, clearly) and replace them with specific dates, counts, or quotes.',
    ],
    commonPitfalls: [
      {
        title: 'Hedging Concrete Facts With "It Seems" or "It Appears"',
        description:
          'Saying "It seems like the report wasn\'t sent by 5:00 PM" or "It appears you forgot" sounds passive-aggressive and turns a solid fact into a debate. State verifiable facts plainly ("The report arrived at 9:30 AM today"); save "It seems/sounds like..." strictly for naming unspoken emotions (Skill 3).',
      },
      {
        title: 'Mind-Reading Intent',
        description:
          'Stating why someone did something ("You ignored my question to avoid committing") as if their internal motive were an observable fact.',
      },
      {
        title: 'Interrogating With "Why"',
        description:
          'Asking "Why did you do that?", which sounds like an accusation rather than neutral fact-gathering.',
      },
    ],
  },
  {
    id: 'skill-3',
    number: 3,
    name: 'Empathy Before Education',
    pillar: 'conflict',
    tagline:
      'Demonstrate full understanding of the other person\'s feelings and pressures before offering facts, logic, or your perspective.',
    fullHeading: 'Skill 3: Empathy Before Education',
    quickCue:
      'Name their emotion or pressure using "It sounds/seems/looks like..." (without "I"), pause 3–4s, and earn "That\'s right" before educating.',
    corePrinciples: [
      'Nobody can absorb your logic, context, or good intentions while they feel unheard, dismissed, or threatened.',
      'Empathy is not agreement or caving in; acknowledging someone\'s reality lowers their defensiveness so they can actually hear yours next.',
      'People shift from adversarial to collaborative the moment they feel genuinely understood ("That\'s right").',
    ],
    tacticalMoves: [
      {
        title: 'Emotion & Constraint Naming',
        summary:
          'Tentatively name the emotion, pressure, or priority behind their words using "It sounds like...", "It seems like...", or "It looks like..."—without using "I" (avoid "I\'m hearing that you...").',
      },
      {
        title: 'Post-Label Silence',
        summary:
          'Stop speaking immediately after naming their experience for 3–4 seconds and let them exhale, elaborate, or correct you.',
      },
      {
        title: 'Earn "That\'s Right" Before Educating',
        summary:
          'Summarize their perspective and what matters to them so accurately that they respond "That\'s right" (true alignment), rather than "You\'re right" (a polite brush-off to end the conversation).',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'When a comment lands harshly on a personal topic',
          reactiveDefault:
            'Re-explaining your point louder when a comment offends someone: "No, listen—factually, what I meant was..."',
          unifiedConstructive:
            '"It sounds like that comparison landed pretty harshly, especially given how personal this topic is for your family. What part of that felt most off to you?"',
        },
      ],
      personal: [
        {
          scenario: 'Friend venting about a frustrating customer service runaround',
          reactiveDefault:
            'Jumping straight into fixing a friend\'s frustration: "That\'s an easy fix—just email their supervisor and tell them..."',
          unifiedConstructive:
            '"It sounds exhausting having to chase down basic answers after you already put down the deposit." (Pause and let them vent before asking if they want ideas.)',
        },
      ],
      business: [
        {
          scenario: 'Client balking at upfront project proposal fees',
          reactiveDefault:
            'Defending your fee structure immediately when a client balks at a proposal.',
          unifiedConstructive:
            '"It sounds like keeping upfront project costs predictable while managing tight quarterly budgets is a real balancing act right now." (Pause for "That\'s right.")',
        },
      ],
    },
    howToApply: [
      'Enforce the "Two-Turn Rule" in tense moments: reflect or ask a curious clarifying question for at least two exchanges before sharing your own counterpoint.',
      'Listen past harsh words for the underlying human pressure (time crunch, fear of looking bad, need for respect, fatigue) and name that pressure neutrally.',
      'Check for receptivity before advising: "Do you want to brainstorm options right now, or mostly just vent for a minute?"',
    ],
    commonPitfalls: [
      {
        title: 'The "I Understand, But..." Eraser',
        description:
          'Following an empathy statement immediately with "but" or "however", which signals that your empathy was just a polite warm-up for your rebuttal.',
      },
      {
        title: 'Making Empathy About Yourself',
        description:
          'Saying "I know exactly how you feel—the same thing happened to me when..." and hijacking the spotlight.',
      },
      {
        title: 'Confusing "You\'re Right" With Buy-In',
        description:
          'Pushing for agreement ("You\'re right") leaves the other person compliant on the surface but unchanged underneath.',
      },
    ],
  },
  {
    id: 'skill-4',
    number: 4,
    name: 'Early Vulnerable Expression',
    pillar: 'conflict',
    tagline:
      'Voice small boundaries, needs, and requests within 24 hours—collaboratively and without blame—before resentment builds.',
    fullHeading: 'Skill 4: Early Vulnerable Expression',
    quickCue:
      'Use the 4-Part Clear Expression within 24h + mutual-benefit framing + calibrated "How/What" or low-pressure "No"-oriented requests ("Would it be a problem if...?").',
    corePrinciples: [
      'Unspoken boundaries silently turn into resentment, sudden blow-ups, or abrupt withdrawal.',
      'True requests invite collaboration and respect the other person\'s autonomy; demands punish or guilt-trip them if they cannot comply.',
      'Framing requests around shared clarity and mutual benefit preserves dignity and makes cooperation easy.',
    ],
    tacticalMoves: [
      {
        title: '4-Part Clear Expression',
        summary:
          'Combine (1) Neutral Observation + (2) True Feeling (or operational impact) + (3) Core Need/Priority + (4) Clear, Doable Request—spoken within 24 hours while the issue is still small.',
      },
      {
        title: 'Mutual-Benefit Framing',
        summary:
          'Connect your boundary to how it helps them (e.g., giving them your undivided focus, protecting project quality, avoiding rushed work).',
      },
      {
        title: 'Calibrated "How" & "What" Questions',
        summary:
          'Invite them to co-design the solution ("How can we set this up so both timelines stay protected?", "What would make that handoff feel smooth on your end?").',
      },
      {
        title: 'Low-Pressure "No"-Oriented Questions',
        summary:
          'Frame requests so they feel safe and uncornered ("Would it be a problem if we pushed our catch-up call to 5:30 PM?").',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Protecting morning focus blocks from mid-workday interruptions',
          reactiveDefault:
            'Tolerating interruptions all week until snapping: "Stop calling me in the middle of my workday!"',
          unifiedConstructive:
            '"When calls come in during my morning focus block, I feel pulled in two directions because I want to actually be present when we talk. Would it be a problem if we saved catch-ups for after 5:00 PM?"',
        },
      ],
      personal: [
        {
          scenario: 'Setting a hard time stop while helping a friend move',
          reactiveDefault:
            'Overcommitting to help a friend move right before an evening class, then sighing and rushing irritably.',
          unifiedConstructive:
            '"I\'d love to help unload the heavy furniture, and I need to head out at 5:30 PM sharp to make my class on time. What\'s the highest-priority load for us to tackle in these 45 minutes?"',
        },
      ],
      business: [
        {
          scenario: 'Holding Phase 1 fee floor while collaborating on billing cadence',
          reactiveDefault:
            'Either discounting core rates out of discomfort, OR issuing a rigid "Take it or leave it" ultimatum.',
          unifiedConstructive:
            '"Our Phase 1 fee reflects the upfront work required so downstream execution doesn\'t hit costly delays. If upfront cash flow is the main constraint, how could we structure milestone billing or multi-project terms so the numbers work for both of us?"',
        },
      ],
    },
    howToApply: [
      'Catch "micro-resentments" (the first time you sigh, over-accommodate, or feel pinched for time) and state a calm, 2-sentence boundary upfront.',
      'Replace vague wishes ("I need more respect/communication") with concrete, doable behavioral requests ("Could you text me if you\'re running more than 15 minutes late?").',
      'In negotiations, hold firm on your core floor while offering flexible how options (payment timing, phased scope, or earned volume milestones).',
    ],
    commonPitfalls: [
      {
        title: 'Grievance Stockpiling',
        description:
          'Waiting weeks to speak up, then dumping five past examples into a single heavy conversation.',
      },
      {
        title: 'Faux Feelings Disguised as Vulnerability',
        description:
          'Saying "I feel disrespected / ignored / used" (which is an accusation about their behavior) instead of owning a true internal feeling ("I feel stretched thin / uneasy / disappointed").',
      },
      {
        title: 'Covert Demands',
        description:
          'Asking "Would you be willing to...?" gently, then punishing, sulking, or arguing if the person says "No."',
      },
    ],
  },
  {
    id: 'skill-5',
    number: 5,
    name: 'Warm Presence & Genuine Curiosity',
    pillar: 'connection',
    tagline:
      'Put down the pressure to perform or impress, and tune fully into what is interesting and alive in the other person.',
    fullHeading: 'Skill 5: Warm Presence & Genuine Curiosity',
    quickCue:
      'Smile warmly, use their name naturally, ask open "What/How" story prompts, aim for a 70/30 listening ratio, and honor Yellow/Red cues.',
    corePrinciples: [
      'Connection deepens fastest when you shift from trying to be interesting to being genuinely interested.',
      'Simple nonverbal signals—an unhurried posture, a warm smile, and using a person\'s name—establish safety before any deep conversation begins.',
      'Every person carries craft, history, and perspective you do not yet know; curiosity turns routine encounters into energizing moments.',
    ],
    tacticalMoves: [
      {
        title: 'Warm Entry & Name Anchoring',
        summary:
          'Offer a relaxed smile on arrival, greet individuals in a group by name, and use a new acquaintance\'s name naturally once or twice in conversation.',
      },
      {
        title: 'Open Story Prompts',
        summary:
          'Ask open "What" or "How" questions that invite stories rather than one-word facts ("What got you interested in that line of work?", "What\'s been the best part of your week?").',
      },
      {
        title: 'Brief Vocal Encouragers + Key-Word Echoes',
        summary:
          'Use light, warm nudges ("No kidding?", "Really?") or echo 1–2 intriguing words they just used, then let silence invite the rest of their story.',
      },
      {
        title: 'The 70/30 Listening Ratio',
        summary:
          'Aim to let the other person do ~70% of the talking in early or social exchanges before pivoting to your own experiences.',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Meeting a skeptical neighbor, colleague, or official',
          reactiveDefault:
            'Treating a skeptical neighbor, colleague, or official like an adversary to out-argue.',
          unifiedConstructive:
            'Greeting them warmly by name, asking what challenges are top-of-mind on their side right now, and listening for 10 minutes without preparing a rebuttal.',
        },
      ],
      personal: [
        {
          scenario: 'Meeting someone new at a gathering',
          reactiveDefault:
            'Rapid-fire "resume interviewing" at a gathering, or hijacking every topic back to your own hobbies and opinions.',
          unifiedConstructive:
            '"Good to meet you, Maya. Teaching high-school design sounds hands-on—what kind of projects get your students most fired up?"',
        },
      ],
      business: [
        {
          scenario: 'Greeting support staff and opening a client call',
          reactiveDefault:
            'Rushing past reception, support, or site staff as invisible obstacles, or pitching a client before checking in on their world.',
          unifiedConstructive:
            'Greeting staff warmly by name ("Morning, Chris—how\'s the week treating you?"), or opening a client call with: "Before we jump into the scope, Priya, how is your Q2 pipeline shaping up?"',
        },
      ],
    },
    howToApply: [
      'When introduced to someone new, repeat their name immediately ("Great to meet you, Alex") and mentally link it to one detail they share.',
      'Follow up their first answer with one deeper curiosity layer about meaning or experience rather than switching topics or talking about yourself.',
      'Watch reciprocity cues: if they give a Yellow cue (short answer, looking back at work), wrap up warmly instead of pushing more questions.',
    ],
    commonPitfalls: [
      {
        title: 'Interrogation Mode',
        description:
          'Firing three factual questions in a row without warmth, pacing, or brief reflections in between.',
      },
      {
        title: 'Conversational Boomeranging',
        description:
          'Using a question merely as a springboard to launch into your own longer story ("Nice! When I was there last year, I...").',
      },
      {
        title: 'Selective Warmth',
        description:
          'Turning charm on only for "high-value" contacts while being brisk or transactional with service workers, assistants, or support staff.',
      },
    ],
  },
  {
    id: 'skill-6',
    number: 6,
    name: 'Observation-Based Appreciation',
    pillar: 'connection',
    tagline:
      'Offer specific, earned recognition—and receive praise graciously—with zero flattery and zero hidden obligation.',
    fullHeading: 'Skill 6: Observation-Based Appreciation',
    quickCue:
      'Name (1) the concrete action/detail observed + (2) the effort/care or positive impact with zero hook; accept praise with a 2-second breath and "Thank you."',
    corePrinciples: [
      'Generic praise ("You\'re amazing," "Great job") sounds automatic and forgettable; observation-based appreciation lands deeply because it proves you actually paid attention.',
      'Appreciation only builds trust when it carries zero hook—it is a clean gift, never leverage to get favors, reassurance, or affection back.',
      'Receiving appreciation cleanly is half the skill: deflecting or instantly boomeranging a compliment robs the giver of their gift.',
    ],
    tacticalMoves: [
      {
        title: '3-Part Specific Appreciation',
        summary:
          'Name (1) the concrete action, detail, or craft you noticed, + (2) the quality or effort it reflects or how it positively impacted the moment.',
      },
      {
        title: 'Earned Competence Naming',
        summary:
          'Highlight specific care or skill ("It\'s clear how much thought you put into organizing that agenda so everyone got airtime").',
      },
      {
        title: 'Clean Reception (2-Second Landing)',
        summary:
          'When someone compliments or thanks you, pause, smile, use their name, and say a simple "Thank you, [Name]—I really appreciate that" without downplaying or immediately returning a reflex compliment.',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Addressing a scheduling mix-up without erasing steady contributions',
          reactiveDefault:
            'Focusing 100% of a tough conversation on the 10% that went wrong while taking the 90% that works for granted.',
          unifiedConstructive:
            '"Before we talk through Friday\'s scheduling mix-up, I want to say how much I appreciate how reliably you\'ve owned the client updates all month—it\'s taken real pressure off the team."',
        },
      ],
      personal: [
        {
          scenario: 'Giving specific praise and receiving compliments without deflecting',
          reactiveDefault:
            'Vague flattery ("Cool jacket!"), OR brushing off praise ("Oh, it was nothing, I barely knew what I was doing").',
          unifiedConstructive:
            'Giving: "I love the color contrast you picked on that handmade mug—the glaze texture looks sharp." | Receiving: (Smile, pause) "Thanks, Elena—that means a lot. I had fun putting it together."',
        },
      ],
      business: [
        {
          scenario: 'Acknowledging a partner\'s preparation before discussing deliverables',
          reactiveDefault:
            'Diving straight into pricing or deliverables without acknowledging a partner\'s preparation or referral.',
          unifiedConstructive:
            '"Marcus, I really appreciated how clearly your team prepped the background files on the Oak Street project—it made our turnaround seamless."',
        },
      ],
    },
    howToApply: [
      'Aim for one specific, zero-agenda appreciation rep per day (with a barista, colleague, friend, or vendor) based on something concrete you observed.',
      'Test every compliment before speaking: "Am I secretly hoping this makes them like me, forgive me, or say yes?" If yes, strip the hook or hold back.',
      'Practice letting incoming praise sit for a full breath after saying "Thank you" rather than explaining why your effort wasn\'t a big deal.',
    ],
    commonPitfalls: [
      {
        title: 'Appreciation With a Hidden Hook',
        description:
          'Laying on heavy praise right before asking for a favor, a discount, or emotional reassurance.',
      },
      {
        title: 'Over-the-Top Pedestal Praise',
        description:
          'Grandiose statements ("You\'re the most incredible person I\'ve ever met") that create emotional debt or pressure rather than grounded warmth.',
      },
      {
        title: 'Reflexive Deflection',
        description:
          'Minimizing yourself ("Honestly I messed up half of it") when thanked, which subtly forces the other person to reassure you.',
      },
    ],
  },
  {
    id: 'skill-7',
    number: 7,
    name: 'Playful Banter With an Open Exit',
    pillar: 'connection',
    tagline:
      'Bring light, pressure-free humor to interactions and pair every invitation with effortless freedom to say "no."',
    fullHeading: 'Skill 7: Playful Banter With an Open Exit',
    quickCue:
      'Keep humor warm and situational, pair invites with an effortless open exit ("Totally fine if your week is packed"), and leave on a warm Green note.',
    corePrinciples: [
      'Playfulness signals relaxed confidence and social safety—provided it never punches down, tests people, or demands a laugh.',
      'Invitations feel attractive only when saying "no" is completely safe, awkwardness-free, and carries zero guilt or follow-up pursuit.',
      'Leaving an interaction half a beat early while energy is warm leaves people feeling lighter than when you arrived.',
    ],
    tacticalMoves: [
      {
        title: 'Situational / Shared-Moment Humor',
        summary:
          'Make a light, observant remark about a shared moment, mild absurdity, or your own human foible—never teasing someone\'s insecurities.',
      },
      {
        title: 'The Explicit Open Exit',
        summary:
          'Attach a genuine, non-self-deprecating release valve to invites ("Totally fine if your week is packed", "Zero pressure if you\'re lying low tonight").',
      },
      {
        title: 'Low-Pressure "No"-Oriented Check-Ins',
        summary:
          'Make declining or clarifying effortless ("Would it be crazy to grab coffee next week?", "Would it be a problem to let me know by Thursday noon so I can lock in the schedule?").',
      },
      {
        title: 'High-Note Wrap-Up',
        summary:
          'End brief chats cleanly while rapport is Green ("Great catching up—I\'ll let you get back to your afternoon!").',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Defusing minor tension after an honest navigation or group mix-up',
          reactiveDefault:
            'Staying heavy, grim, or self-righteous after a minor group mix-up or miscalculation.',
          unifiedConstructive:
            'Light, self-aware humor that releases tension ("Alright, chalk that detour up to my overly optimistic shortcut math"), then moving forward cleanly.',
        },
      ],
      personal: [
        {
          scenario: 'Sharing a light observation and offering a zero-pressure invite',
          reactiveDefault:
            'Cornering someone first ("Are you free Friday night?") before naming the plan, or double-texting when they take hours to reply.',
          unifiedConstructive:
            '"Running errands in this sideways rain? Okay, I respect the dedication. Hey, I\'ve gotta run, but I\'d love to grab coffee sometime next week if you\'re up for it—totally fine if your schedule\'s slammed."',
        },
      ],
      business: [
        {
          scenario: 'Following up on a pending client decision cleanly',
          reactiveDefault:
            'Sending anxious, needy follow-ups ("Just circling back again to see if you\'ve had a chance to decide!!").',
          unifiedConstructive:
            '"No rush if the team is still reviewing—would it be a problem to confirm by Wednesday afternoon if you\'d like to hold next week\'s slot, just so I can schedule our crew?"',
        },
      ],
    },
    howToApply: [
      'Pair every social or dating invitation with a specific activity + an easy open exit, then put the phone away and let one message stand on its own.',
      'Practice 30-second light exchanges in everyday lines or elevators where your entire goal is one warm laugh/smile and a clean exit.',
      'In business follow-ups, anchor deadlines to a practical operational reason (holding a calendar slot, ordering materials) rather than impatience.',
    ],
    commonPitfalls: [
      {
        title: 'Self-Rejecting Open Exits',
        description:
          'Turning a clean exit into Eeyore self-pity ("You\'re probably way too busy for someone like me anyway, sorry to bother you").',
      },
      {
        title: 'Sarcasm or "Devil\'s Advocate" Teasing',
        description:
          'Confusing dry contrarianism or edgy debates with playful banter; real playfulness makes people feel at ease, not on trial.',
      },
      {
        title: 'Testing or Double-Texting After Offering an Exit',
        description:
          'Claiming "no pressure," then sending follow-up nudges, editing sent texts repeatedly, or acting frosty when they take the exit.',
      },
    ],
  },
  {
    id: 'skill-8',
    number: 8,
    name: 'Grounded Confidence',
    pillar: 'connection',
    tagline:
      'Own mistakes cleanly, tolerate silence or "no" without spiraling, and refuse to turn self-criticism into someone else\'s burden.',
    fullHeading: 'Skill 8: Grounded Confidence',
    quickCue:
      'Name mistakes upfront in one clean sentence + corrective next step, leave unanswered texts in peace, and meet Yellow/Red cues with calm dignity.',
    corePrinciples: [
      'Grounded confidence sits directly between defensive ego (refusing to admit fault) and shame collapse (beating yourself up so harshly that others have to comfort you).',
      'Admitting an error quickly, plainly, and without drama disarms frustration and projects high self-respect and competence.',
      'Unanswered messages, Yellow/Red cues, and declined invitations are normal information about timing or fit—not verdicts on your worth.',
    ],
    tacticalMoves: [
      {
        title: 'Upfront Friction Naming',
        summary:
          'Proactively name your own mistake, delay, or the awkward elephant in the room in a calm, matter-of-fact voice before the other person has to raise it.',
      },
      {
        title: 'Clean Ownership + Forward Pivot',
        summary:
          'State a concise apology for the specific action + the corrective next step ("My mistake on that date—here\'s the updated schedule"), without groveling or over-explaining excuses.',
      },
      {
        title: 'Graceful Acceptance of "No"',
        summary:
          'Meet declined invites, feedback, or boundaries with steady warmth ("Totally fair—hope you have a great weekend!") and zero pursuit.',
      },
      {
        title: 'Self-Compassion Over Rumination',
        summary:
          'When embarrassment or rejection stings, name your own feeling privately ("That stings; I wanted connection") and resist urgency-driven texting.',
      },
    ],
    focusAreaExamples: {
      conflict: [
        {
          scenario: 'Owning an interruption without ego defense or self-attack',
          reactiveDefault:
            'Either arguing to justify a slip, OR collapsing into heavy self-attack ("I ruin everything, I don\'t know how anyone puts up with me").',
          unifiedConstructive:
            '"Hey, I realized I cut you off twice earlier when I was feeling rushed. That wasn\'t fair to you—I\'m here and listening now."',
        },
      ],
      personal: [
        {
          scenario: 'Handling unanswered texts or a polite decline',
          reactiveDefault:
            'Spiraling over an unreturned message, sending an apology text for texting, or taking a polite "no" personally.',
          unifiedConstructive:
            'Letting an unanswered text sit indefinitely in peace, or replying to a declined invite with: "No worries at all—enjoy the quiet night in! Catch you next time."',
        },
      ],
      business: [
        {
          scenario: 'Catching and fixing a client estimate error upfront',
          reactiveDefault:
            'Hiding a minor error hoping nobody notices, OR writing a three-paragraph anxious explanation when something slips.',
          unifiedConstructive:
            '"Morning Taylor—I caught a $75 line-item error in yesterday\'s estimate. The original $2,400 figure we discussed on the call is the right one, and I\'ve attached the corrected sheet."',
        },
      ],
    },
    howToApply: [
      'When you catch a mistake, apply the One-Sentence Ownership Rule: name the error plainly, state the fix or ask what\'s needed, and skip the defensive backstory.',
      'Practice Distress Tolerance With Screens: when an unanswered message or awkward moment triggers anxiety, put the phone in another room for 60 minutes instead of seeking reassurance.',
      'Audit apologies: replace "Sorry I\'m such a mess / sorry for bothering you" with "Thanks for your patience" or "My bad on the timing."',
    ],
    commonPitfalls: [
      {
        title: 'Shame-Dumping Apologies',
        description:
          'Over-apologizing so intensely that the person you impacted now has to stop and emotionally soothe you.',
      },
      {
        title: 'Confusing Bluntness With Confidence',
        description:
          'Framing abrasive, unfiltered opinions as "just being honest and authentic" while ignoring how they land on others.',
      },
      {
        title: 'Over-Explaining Your Growth or Intentions',
        description:
          'Writing long paragraphs to prove you\'ve changed or meant well, instead of letting calm, consistent behavior speak for itself.',
      },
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
      'Rewrite recent triggers into neutral observations + feelings + needs + requests; practice 10-second exits from unwinnable debates.',
    personalFocus:
      'Practice specific appreciation, light banter lines, and zero-pressure open exits out loud.',
    businessFocus:
      'Script scope/fee boundaries, upfront friction naming, constraint reflections, and conditional trade options before calls.',
    dailyTitle: 'Tier 1: Solo Rehearsal (Written or Spoken Practice)',
    dailyOpportunityLabel: 'Planned Opportunity / Exercise',
    dailyOpportunityPlaceholder:
      'e.g., Rewrite a recent trigger using the 4-part expression, rehearse 2 appreciations aloud, or script a client boundary check-in',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? How did the pacing and phrasing feel in my body?',
  },
  {
    id: 'tier2',
    tierLabel: 'Tier 2: Low-Stakes',
    shortName: 'Low-Stakes',
    environment: 'Everyday Interactions',
    conflictFocus:
      'Notice impatience in traffic, lines, or shared spaces; unclench jaw and slow vocal delivery by 15%.',
    personalFocus:
      'Offer an easy smile, use names on badges/intros, and ask one curious question with service staff or neighbors.',
    businessFocus:
      'Greet receptionists, coordinators, and site/office staff warmly by name; stay calm and collaborative during minor delays.',
    dailyTitle: 'Tier 2: Low-Stakes (Everyday Interactions)',
    dailyOpportunityLabel: 'Planned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Slow pace 15% in a busy line, greet staff warmly by name, or ask one curious follow-up question',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? What went well, and what would I adjust?',
  },
  {
    id: 'tier3',
    tierLabel: 'Tier 3: Trusted Circle',
    shortName: 'Trusted Circle',
    environment: 'Friends, Family, Colleagues & Peers',
    conflictFocus:
      'Reflect feelings before offering solutions or facts with friends/family; voice small schedule limits early.',
    personalFocus:
      'Ask curious follow-ups at dinners or group outings; keep focus on their story; accept compliments without deflecting.',
    businessFocus:
      'Build peer rapport with repeat clients, colleagues, and partners; ask about their upcoming priorities before pitching.',
    dailyTitle: 'Tier 3: Trusted Circle (Friends, Family, Colleagues & Peers)',
    dailyOpportunityLabel: 'Planned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Reflect a friend\'s feeling before advising, receive a compliment cleanly, or ask a repeat client about Q2 priorities',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? Did I lead with empathy, curiosity, or specific observation?',
  },
  {
    id: 'tier4',
    tierLabel: 'Tier 4: High-Stakes',
    shortName: 'High-Stakes',
    environment: 'Active Friction, High-Interest Connection, or Negotiation',
    conflictFocus:
      'De-escalate active tension using key-word echoes and emotion naming; own missteps cleanly without defensive arguing or shame spirals.',
    personalFocus:
      'Extend genuine social/dating invitations with an explicit open exit; accept Yellow or Red cues with grounded calm.',
    businessFocus:
      'Hold firm on core pricing or scope floors while exploring win-win adjustments using "How" and "What" questions.',
    dailyTitle: 'Tier 4: High-Stakes (Conflict, High-Interest Connection, or Pricing Negotiation)',
    dailyOpportunityLabel: 'Planned or Unplanned Opportunity',
    dailyOpportunityPlaceholder:
      'e.g., Hold a scope/pricing boundary with a calibrated "How/What" question, de-escalate friction, or send an open-exit invite',
    dailyReflectionPlaceholder:
      'Did I achieve my goal? How cleanly did I regulate my nervous system, reflect, or honor cues?',
  },
];

export const QUICK_REFERENCE_DATA: QuickReferenceData = {
  preInteractionReset: {
    title: '30-Second Pre-Interaction Reset',
    duration: '30 Seconds',
    lead: 'Run this quick check before entering a meeting, picking up a call, replying to a tense message, or walking into a social room.',
    steps: [
      {
        step: '1. Body (10s)',
        checkFor:
          'Jaw clenching, raised shoulders, shallow chest breathing, stomach tightness, or urge to rush.',
        resetAction:
          'Unclench jaw, drop shoulders, and take one slow 4-second exhale to signal physical safety.',
      },
      {
        step: '2. Voice & Pace (10s)',
        checkFor: 'Clipped, rapid, defensive, or overly loud/eager vocal energy.',
        resetAction:
          'Slow speaking speed by 15%. Choose a warm, unhurried tone (social) or a calm, downward-inflecting tone (boundaries/friction).',
      },
      {
        step: '3. Intention & Exit (10s)',
        checkFor:
          'Need to "win," prove a point, fix the other person, or force a specific outcome.',
        resetAction:
          'Pick one goal: understand their perspective first, or offer warmth with zero obligation and a clean exit.',
      },
    ],
  },
  realTimeLoop: [
    {
      stepNumber: 1,
      title: 'REGULATE',
      objective: 'Interrupt reactivity before speaking.',
      action:
        'Catch physical tension early. Exhale, slow your pace by 15%, use the person\'s name naturally, and allow 3–4 seconds of calm silence instead of rushing to fill air.',
    },
    {
      stepNumber: 2,
      title: 'REFLECT & NAME',
      objective: 'Help them feel fully heard before you explain.',
      action:
        'Echo their last 1–3 key words with gentle curiosity, or name the emotion/constraint you hear ("It sounds like..."), then stop talking until they confirm ("That\'s right").',
    },
    {
      stepNumber: 3,
      title: 'EXPRESS CLEARLY',
      objective: 'Share your side without blame or hedging.',
      action:
        'State neutral, camera-verifiable observations (no character labels), own your actual feelings/needs or operational constraints, and frame boundaries around mutual clarity.',
    },
    {
      stepNumber: 4,
      title: 'CALIBRATE & INVITE',
      objective: 'Collaborate while protecting autonomy.',
      action:
        'Use open "How" or "What" questions to solve constraints together ("How can we structure this so...?"), or use low-pressure / open-exit phrasing ("Totally fine if timing is tight").',
    },
  ],
  safetyReciprocityCues: [
    {
      level: 'Green',
      subtitle: 'Engaged',
      signals:
        'Relaxed posture angled toward you; steady eye contact and genuine smile; asking follow-up questions; laughing or extending the topic.',
      meaning:
        'Comfortable, receptive, and open to continued connection or collaboration.',
      action:
        'Stay unhurried. Safe to share specific appreciation, light humor, curious follow-ups, or a low-pressure invitation.',
    },
    {
      level: 'Yellow',
      subtitle: 'Neutral / Polite',
      signals:
        'Brief, polite answers; body angled toward the exit/task; checking phone, watch, or screen; nodding without adding to the thread; delayed or short replies.',
      meaning:
        'Busy, tired, distracted, cautious, or keeping the interaction strictly logistical.',
      action:
        'Do not chase or try harder to win them over. Drop banter or persuasion, keep warmth concise, and wrap up cleanly.',
    },
    {
      level: 'Red',
      subtitle: 'Boundary / Exit',
      signals:
        'Stepping back; closed posture; one-word or clipped replies; avoiding eye contact; directly stating they are busy, overwhelmed, or not interested.',
      meaning: 'Clear boundary, low capacity, or mismatch.',
      action:
        'Exit immediately with warmth and dignity. Accept the first "no" with zero defensiveness, zero self-deprecation, and zero follow-up nudges.',
    },
  ],
  practiceTiers: PRACTICE_TIERS,
  cheatSheetPartA: [
    {
      id: 'part-a-foundational',
      title: '1. Foundational Principles for Navigating People',
      items: [
        {
          principle: 'Drop criticism, condemnation, and complaining.',
          note: 'Criticism puts people on the defensive and prompts them to justify themselves while hurting their pride.',
        },
        {
          principle: 'Offer specific, sincere appreciation.',
          note: 'Look for what people are doing right and name it concretely—without flattery or ulterior motives.',
        },
        {
          principle: 'Connect requests to what the other person values.',
          note: 'Frame boundaries, proposals, and solutions around their goals, relief, autonomy, or priorities alongside your own.',
        },
      ],
    },
    {
      id: 'part-a-warmth',
      title: '2. Six Habits That Build Immediate Warmth',
      items: [
        {
          principle: 'Be genuinely interested rather than trying to be interesting.',
          note: 'Ask curious questions about their life, craft, and perspective.',
        },
        {
          principle: 'Lead with a warm facial expression and relaxed smile.',
          note: 'Nonverbal warmth signals safety before your first word lands.',
        },
        {
          principle: 'Remember and use people\'s names naturally.',
          note: 'A person\'s name signals individual respect and presence in both 1-on-1 and group settings.',
        },
        {
          principle: 'Listen generously.',
          note: 'Encourage others to talk about themselves and resist interrupting or topping their stories.',
        },
        {
          principle: 'Converse in terms of the other person\'s interests.',
          note: 'Tune into the topics that light them up.',
        },
        {
          principle: 'Acknowledge their dignity and contribution sincerely.',
          note: 'Help people feel genuinely seen and respected after interacting with you.',
        },
      ],
    },
    {
      id: 'part-a-disagreement',
      title: '3. Navigating Disagreement & Leadership Without Resentment',
      items: [
        {
          principle: 'Exit unwinnable arguments within 10 seconds.',
          note: 'You cannot "win" a debate by overpowering someone; winning an argument usually costs goodwill.',
        },
        {
          principle: 'Respect their viewpoint—never say "You\'re wrong."',
          note: 'Direct contradiction locks pride into combat; get curious about how they arrived at their view instead.',
        },
        {
          principle: 'When you are wrong, admit it quickly and cleanly.',
          note: 'Naming your own misstep upfront removes 90% of the other person\'s frustration.',
        },
        {
          principle: 'Open difficult conversations in a warm, steady tone.',
          note: 'Start with shared ground or appreciation rather than a cold indictment.',
        },
        {
          principle: 'Let the other person talk out their full perspective first.',
          note: 'Do not pitch solutions while they still have unvoiced objections.',
        },
        {
          principle: 'Always give the other person room to save face.',
          note: 'Never corner, embarrass, or gloat when someone misses a detail or backs down.',
        },
        {
          principle: 'Ask collaborative questions instead of issuing direct orders.',
          note: '("What do you think of trying...?" or "Would this timeline work on your end?")',
        },
      ],
    },
  ],
  cheatSheetPartB: [
    {
      move: 'Slow, Downward-Inflecting Voice',
      howAndWhen:
        'Slow speaking pace by ~15%, lower vocal tension, and inflect downward at sentence ends. Use for calm boundaries and de-escalation.',
      genericStem:
        '"Our Phase 1 project fee is fixed based on the upfront research and setup required."',
    },
    {
      move: 'Key-Word Reflection (1–3 Word Echo)',
      howAndWhen:
        'Repeat their last 1–3 critical words with a gentle, curious upward inflection, then pause for 3–4 seconds.',
      genericStem:
        'Counterpart: "This timeline is way too tight for our team." → You: "Too tight for your team?" (Silence)',
    },
    {
      move: 'Intentional Silence (3–4s Pause)',
      howAndWhen:
        'Resist filling quiet gaps right after an echo, emotion name, or boundary statement. Let silence do the heavy lifting.',
      genericStem:
        '(Deliver reflection or question → relax shoulders → count 4 seconds silently.)',
    },
    {
      move: 'Emotion & Constraint Naming',
      howAndWhen:
        'Tentatively name their unspoken emotion, pressure, or dynamic without using "I" (which triggers defensiveness). Never use this to state concrete facts.',
      genericStem:
        '"It sounds like..." / "It seems like..." / "It looks like..." + (3–4s pause)',
    },
    {
      move: 'Upfront Friction Naming',
      howAndWhen:
        'Proactively voice the worst concern, awkwardness, or hesitation they might have about your position before they say it.',
      genericStem:
        '"You might feel like this timeline boundary is rigid given how fast things are moving..."',
    },
    {
      move: 'Earning "That\'s Right"',
      howAndWhen:
        'Summarize their pressures and goals so accurately they say "That\'s right" (true alignment). Beware "You\'re right" (polite brush-off).',
      genericStem:
        '"So keeping upfront costs predictable while avoiding mid-project delays is the top priority right now."',
    },
    {
      move: 'Calibrated "How" & "What" Questions',
      howAndWhen:
        'Open-ended questions starting with How or What (avoid accusatory Why). Invites them to help solve your constraint.',
      genericStem:
        '"What would make this handoff structure comfortable for your team?" / "How can we phase the deliverables so it fits this quarter\'s budget?"',
    },
    {
      move: 'Low-Pressure "No"-Oriented Questions',
      howAndWhen:
        'Frame check-ins or proposals so saying "No" agrees with you and protects their sense of choice and safety.',
      genericStem:
        '"Would it be a problem to confirm by Thursday noon?" / "Is it a bad idea to lock in Phase 1 before finalizing the add-ons?"',
    },
    {
      move: 'Conditional Value Trade (Milestone Pivot)',
      howAndWhen:
        'Never discount core rates for vague future promises. Trade rate adjustments only for reduced scope, upfront certainty, or completed volume milestones.',
      genericStem:
        '"Once we complete three projects together over the year, that automatically unlocks our 15% partner rate on subsequent work."',
    },
  ],
  feelingsAndNeeds: {
    heading: 'Emotional & Needs Literacy: Feelings, Faux Feelings & Universal Needs',
    formula:
      '"When [Neutral, Camera-Verifiable Observation], I feel [True Internal Feeling] because I need/value [Universal Human Need]. Would you be willing to / How can we [Specific, Doable Request]?"',
    feelingsMet: [
      {
        category: 'Peaceful, Calm & Grounded',
        words: [
          'At ease',
          'balanced',
          'calm',
          'centered',
          'clear',
          'collected',
          'comfortable',
          'composed',
          'content',
          'equanimous',
          'fulfilled',
          'grounded',
          'mellow',
          'peaceful',
          'quiet',
          'relaxed',
          'relieved',
          'rested',
          'safe',
          'satisfied',
          'secure',
          'serene',
          'settled',
          'spacious',
          'steady',
          'still',
          'tranquil',
          'unhurried',
        ],
      },
      {
        category: 'Affectionate, Warm & Connected',
        words: [
          'Accepted',
          'affectionate',
          'appreciative',
          'caring',
          'close',
          'compassionate',
          'connected',
          'empathetic',
          'fond',
          'friendly',
          'generous',
          'gentle',
          'kind',
          'loving',
          'moved',
          'open',
          'open-hearted',
          'receptive',
          'supported',
          'sympathetic',
          'tender',
          'touched',
          'trusting',
          'understood',
          'warm',
          'welcomed',
        ],
      },
      {
        category: 'Joyful, Happy & Delighted',
        words: [
          'Amused',
          'blissful',
          'bright',
          'buoyant',
          'cheerful',
          'delighted',
          'ecstatic',
          'elated',
          'glad',
          'gleeful',
          'gratified',
          'happy',
          'jovial',
          'joyful',
          'lighthearted',
          'overjoyed',
          'pleased',
          'radiant',
          'thrilled',
          'uplifted',
        ],
      },
      {
        category: 'Energized, Playful & Alive',
        words: [
          'Adventurous',
          'alive',
          'animated',
          'bubbly',
          'eager',
          'energetic',
          'enlivened',
          'enthusiastic',
          'excited',
          'exuberant',
          'giddy',
          'invigorated',
          'lively',
          'passionate',
          'peppy',
          'playful',
          'refreshed',
          'rejuvenated',
          'spirited',
          'spontaneous',
          'vibrant',
          'zesty',
        ],
      },
      {
        category: 'Engaged, Curious & Inspired',
        words: [
          'Absorbed',
          'alert',
          'attentive',
          'awakened',
          'captivated',
          'curious',
          'enchanted',
          'encouraged',
          'engrossed',
          'fascinated',
          'focused',
          'hopeful',
          'inspired',
          'interested',
          'intrigued',
          'involved',
          'motivated',
          'optimistic',
          'present',
          'stimulated',
          'spellbound',
        ],
      },
      {
        category: 'Confident, Capable & Empowered',
        words: [
          'Assured',
          'bold',
          'brave',
          'capable',
          'certain',
          'clear-headed',
          'competent',
          'confident',
          'courageous',
          'determined',
          'effective',
          'empowered',
          'fearless',
          'firm',
          'independent',
          'proud',
          'purposeful',
          'ready',
          'resilient',
          'resolute',
          'self-assured',
          'solid',
          'strong',
          'sure',
        ],
      },
      {
        category: 'Grateful, Humble & Awe-Struck',
        words: [
          'Appreciative',
          'awed',
          'humbled',
          'inspired',
          'moved',
          'nostalgic',
          'peaceful',
          'reflective',
          'reverent',
          'thankful',
          'touched',
          'wonder-filled',
        ],
      },
    ],
    feelingsUnmet: [
      {
        category: 'Afraid, Anxious & Guarded',
        words: [
          'Alarmed',
          'anxious',
          'apprehensive',
          'cautious',
          'concerned',
          'defensive',
          'dread-filled',
          'fearful',
          'foreboding',
          'frightened',
          'guarded',
          'hesitant',
          'insecure',
          'jittery',
          'nervous',
          'on edge',
          'panicked',
          'petrified',
          'rattled',
          'reluctant',
          'scared',
          'shaky',
          'suspicious',
          'terrified',
          'timid',
          'uneasy',
          'ungrounded',
          'vulnerable',
          'wary',
          'worried',
        ],
      },
      {
        category: 'Tense, Stressed & Overstimulated',
        words: [
          'Agitated',
          'cramped',
          'cranky',
          'distressed',
          'edgy',
          'fidgety',
          'frantic',
          'frazzled',
          'harried',
          'high-strung',
          'keyed up',
          'overloaded',
          'overwhelmed',
          'pressured',
          'restless',
          'rattled',
          'constricted',
          'stressed',
          'stretched thin',
          'tight',
          'turbulent',
          'uncomfortable',
          'unsettled',
          'uptight',
          'wired',
        ],
      },
      {
        category: 'Angry, Frustrated & Irritated (Secondary Alarm-Bell Feelings)',
        note: 'Clinical Note: Anger and resentment act as secondary alarm bells pointing to a protective judgment plus a primary vulnerable feeling underneath—such as hurt, fear, helplessness, or exhaustion.',
        words: [
          'Aggravated',
          'angry',
          'annoyed',
          'bitter',
          'bothered',
          'displeased',
          'exasperated',
          'frustrated',
          'furious',
          'hostile',
          'impatient',
          'incensed',
          'indignant',
          'irate',
          'irked',
          'irritable',
          'livid',
          'mad',
          'outraged',
          'peeved',
          'resentful',
          'vexed',
        ],
      },
      {
        category: 'Hurt, Tender & Heartbroken',
        words: [
          'Aching',
          'bruised',
          'crushed',
          'cut',
          'devastated',
          'fragile',
          'grieving',
          'heartbroken',
          'hurt',
          'anguished',
          'pained',
          'raw',
          'sensitive',
          'shattered',
          'sore',
          'stung',
          'tender',
          'wounded',
        ],
      },
      {
        category: 'Sad, Heavy & Disappointed',
        words: [
          'Blue',
          'crestfallen',
          'defeated',
          'deflated',
          'dejected',
          'depressed',
          'despondent',
          'disappointed',
          'discouraged',
          'disheartened',
          'dismayed',
          'downcast',
          'forlorn',
          'gloomy',
          'grief-stricken',
          'heavy',
          'heavy-hearted',
          'hopeless',
          'melancholy',
          'miserable',
          'mournful',
          'sad',
          'sorrowful',
          'tearful',
          'unhappy',
          'wistful',
          'wretched',
        ],
      },
      {
        category: 'Lonely, Disconnected & Detached',
        words: [
          'Alienated',
          'aloof',
          'apathetic',
          'bored',
          'cold',
          'closed off',
          'detached',
          'distant',
          'disengaged',
          'empty',
          'estranged',
          'flat',
          'hollow',
          'indifferent',
          'isolated',
          'listless',
          'lonely',
          'numb',
          'removed',
          'shut down',
          'uninterested',
          'withdrawn',
        ],
      },
      {
        category: 'Confused, Torn & Uncertain',
        words: [
          'Ambivalent',
          'baffled',
          'bewildered',
          'cloudy',
          'conflicted',
          'confused',
          'dazed',
          'disoriented',
          'distracted',
          'doubtful',
          'foggy',
          'hesitant',
          'indecisive',
          'lost',
          'mixed up',
          'mystified',
          'perplexed',
          'puzzled',
          'skeptical',
          'stalled',
          'stuck',
          'torn',
          'uncertain',
          'undecided',
          'unsure',
        ],
      },
      {
        category: 'Embarrassed, Guilty & Self-Conscious',
        words: [
          'Ashamed',
          'awkward',
          'chagrined',
          'contrite',
          'embarrassed',
          'exposed',
          'flustered',
          'foolish',
          'guilty',
          'humiliated',
          'inadequate',
          'mortified',
          'regretful',
          'remorseful',
          'self-conscious',
          'sheepish',
          'small',
          'uncomfortable',
        ],
      },
      {
        category: 'Fatigued, Depleted & Low-Bandwidth',
        words: [
          'Beat',
          'burnt out',
          'depleted',
          'drained',
          'drowsy',
          'exhausted',
          'fatigued',
          'foggy',
          'heavy-limbed',
          'lethargic',
          'low-energy',
          'overtired',
          'run-down',
          'sleepy',
          'sluggish',
          'spent',
          'tired',
          'unfocused',
          'weary',
          'worn out',
        ],
      },
      {
        category: 'Powerless, Stuck & Helpless',
        words: [
          'Blocked',
          'defeated',
          'fragile',
          'helpless',
          'impotent',
          'incapable',
          'inhibited',
          'overwhelmed',
          'paralyzed',
          'powerless',
          'resigned',
          'small',
          'stuck',
          'trapped',
          'unequipped',
          'useless',
          'weak',
        ],
      },
    ],
    fauxFeelingsIntro:
      'Phrases like "I feel ignored" or "I feel disrespected" describe what you think the other person is doing wrong, not what is happening inside your body. Use this table to translate blame-loaded evaluations into clean feelings and universal needs before speaking.',
    fauxFeelingsTable: [
      {
        fauxFeeling: 'Abandoned',
        trueFeelings: 'Scared, hurt, lonely, panicked, sad, vulnerable',
        unmetNeeds: 'Reassurance, consistency, connection, reliability, belonging',
      },
      {
        fauxFeeling: 'Angry (Secondary Alarm Bell)',
        trueFeelings: 'Hurt, scared, powerless, overwhelmed, exhausted',
        unmetNeeds: 'Respect, autonomy, fairness, emotional safety, to be heard',
      },
      {
        fauxFeeling: 'Attacked / Accused',
        trueFeelings: 'Scared, guarded, tense, hurt, alarmed, defensive',
        unmetNeeds: 'Emotional safety, fairness, respect, non-judgment, understanding',
      },
      {
        fauxFeeling: 'Betrayed / Let Down',
        trueFeelings: 'Hurt, shocked, sad, grieving, unsettled, wary',
        unmetNeeds: 'Trust, honesty, reliability, consistency, integrity',
      },
      {
        fauxFeeling: 'Blamed / Scapegoated',
        trueFeelings: 'Indignant, hurt, anxious, powerless, frustrated',
        unmetNeeds: 'Fairness, accountability, accuracy, shared responsibility, clarity',
      },
      {
        fauxFeeling: 'Cornered / Trapped',
        trueFeelings: 'Panicked, tense, resentful, uneasy, suffocated',
        unmetNeeds: 'Choice, autonomy, space, open exit, unhurried pacing',
      },
      {
        fauxFeeling: 'Criticized / Judged',
        trueFeelings: 'Hurt, embarrassed, guarded, anxious, small',
        unmetNeeds: 'Acceptance, appreciation, emotional safety, respect, grace',
      },
      {
        fauxFeeling: 'Diminished / Patronized / Talked Down To',
        trueFeelings: 'Annoyed, hurt, small, embarrassed, resentful',
        unmetNeeds: 'Equality, respect, dignity, mutuality, acknowledgment of competence',
      },
      {
        fauxFeeling: 'Dismissed / Brushed Off',
        trueFeelings: 'Sad, frustrated, discouraged, lonely, hurt',
        unmetNeeds: 'To be heard and seen, consideration, mattering, empathy',
      },
      {
        fauxFeeling: 'Disrespected',
        trueFeelings: 'Hurt, frustrated, tense, indignant, guarded',
        unmetNeeds: 'Respect, consideration, mutuality, dignity, fairness',
      },
      {
        fauxFeeling: 'Excluded / Left Out',
        trueFeelings: 'Lonely, sad, hurt, insecure, awkward',
        unmetNeeds: 'Inclusion, belonging, community, warmth, invitation',
      },
      {
        fauxFeeling: 'Guilt-Tripped / Obligated',
        trueFeelings: 'Resentful, tense, heavy, torn, uneasy',
        unmetNeeds: 'Autonomy, choice, emotional freedom, honest requests (not demands)',
      },
      {
        fauxFeeling: 'Hovered Over / Rushed',
        trueFeelings: 'Tense, anxious, irritable, frazzled, flustered',
        unmetNeeds: 'Space, patience, unhurried pacing, trust, autonomy',
      },
      {
        fauxFeeling: 'Ignored / Ghosted / Unseen',
        trueFeelings: 'Lonely, sad, anxious, hurt, confused',
        unmetNeeds: 'Connection, clarity, closure, consideration, responsiveness',
      },
      {
        fauxFeeling: 'Intimidated / Bullied',
        trueFeelings: 'Scared, shaky, tense, small, powerless',
        unmetNeeds: 'Physical/emotional safety, respect, equality, protection',
      },
      {
        fauxFeeling: 'Invalidated / Unheard',
        trueFeelings: 'Frustrated, lonely, discouraged, exhausted, hurt',
        unmetNeeds: 'Empathy, understanding, presence, validation, mutuality',
      },
      {
        fauxFeeling: 'Manipulated / Coerced',
        trueFeelings: 'Guarded, wary, resentful, uneasy, angry',
        unmetNeeds: 'Transparency, honesty, trust, autonomy, free choice',
      },
      {
        fauxFeeling: 'Micromanaged / Controlled',
        trueFeelings: 'Frustrated, stifled, tense, discouraged, resentful',
        unmetNeeds: 'Trust, independence, agency, competence, self-determination',
      },
      {
        fauxFeeling: 'Misunderstood / Misrepresented',
        trueFeelings: 'Frustrated, anxious, lonely, unsettled, sad',
        unmetNeeds: 'Clarity, accurate understanding, active listening, patience',
      },
      {
        fauxFeeling: 'Provoked / Baited',
        trueFeelings: 'Agitated, tense, wary, frustrated, guarded',
        unmetNeeds: 'Peace, mutual respect, steadiness, good-faith dialogue',
      },
      {
        fauxFeeling: 'Rejected / Unwanted',
        trueFeelings: 'Hurt, sad, lonely, embarrassed, tender, insecure',
        unmetNeeds: 'Belonging, acceptance, warmth, reassurance, self-compassion',
      },
      {
        fauxFeeling: 'Stonewalled / Shut Out',
        trueFeelings: 'Lonely, helpless, anxious, frustrated, sad',
        unmetNeeds: 'Openness, engagement, clarity, emotional availability, repair',
      },
      {
        fauxFeeling: 'Taken for Granted / Unappreciated',
        trueFeelings: 'Tired, resentful, disappointed, heavy-hearted',
        unmetNeeds: 'Appreciation, reciprocity, recognition, shared effort, care',
      },
      {
        fauxFeeling: 'Used / Exploited',
        trueFeelings: 'Resentful, hurt, depleted, wary, guarded',
        unmetNeeds: 'Reciprocity, fairness, mutual care, clear boundaries, partnership',
      },
    ],
    universalNeedsIntro:
      'Universal needs are qualities every human requires to thrive—they never reference a specific person doing a specific action.',
    universalNeeds: [
      {
        category: 'Connection, Belonging & Warmth',
        words: [
          'Acceptance',
          'affection',
          'appreciation',
          'belonging',
          'closeness',
          'camaraderie',
          'community',
          'companionship',
          'compassion',
          'friendliness',
          'inclusion',
          'intimacy',
          'kindness',
          'love',
          'mutuality',
          'nurturing',
          'partnership',
          'presence',
          'shared experience',
          'support',
          'tenderness',
          'warmth',
        ],
      },
      {
        category: 'Empathy, Presence & Understanding',
        words: [
          'Active listening',
          'acknowledgment',
          'attunement',
          'being heard',
          'being known',
          'being seen',
          'care',
          'consideration',
          'curiosity',
          'emotional availability',
          'empathy',
          'non-judgment',
          'patience',
          'receptivity',
          'recognition',
          'sensitivity',
          'understanding',
        ],
      },
      {
        category: 'Autonomy, Choice & Space',
        words: [
          'Agency',
          'boundaries',
          'choice',
          'consent',
          'emotional freedom',
          'empowerment',
          'flexibility',
          'freedom',
          'independence',
          'open exit',
          'personal space',
          'room to breathe',
          'self-determination',
          'self-direction',
          'sovereignty',
          'spontaneity',
          'unhurried pacing',
        ],
      },
      {
        category: 'Safety, Trust & Predictability',
        words: [
          'Accountability',
          'certainty',
          'clear expectations',
          'commitment',
          'consistency',
          'continuity',
          'dependability',
          'emotional safety',
          'follow-through',
          'order',
          'physical safety',
          'predictability',
          'protection',
          'reassurance',
          'reliability',
          'security',
          'stability',
          'steadiness',
          'structure',
          'trust',
        ],
      },
      {
        category: 'Respect, Dignity & Fairness',
        words: [
          'Balance',
          'collaboration',
          'cooperation',
          'dignity',
          'equality',
          'equity',
          'face-saving',
          'fairness',
          'justice',
          'mutual respect',
          'parity',
          'reciprocity',
          'respect for time',
          'shared responsibility',
          'voice',
        ],
      },
      {
        category: 'Honesty, Clarity & Integrity',
        words: [
          'Alignment',
          'authenticity',
          'candor',
          'clarity',
          'closure',
          'congruence',
          'directness',
          'feedback',
          'genuineness',
          'honesty',
          'integrity',
          'openness',
          'self-awareness',
          'self-respect',
          'self-responsibility',
          'sincerity',
          'transparency',
          'truth',
        ],
      },
      {
        category: 'Physical Well-Being & Somatic Bandwidth',
        words: [
          'Air',
          'bodily comfort',
          'digestive ease',
          'energy',
          'health',
          'hydration',
          'movement and exercise',
          'nourishment',
          'physical rest',
          'physical touch',
          'recovery',
          'regulation',
          'sexual expression',
          'shelter',
          'sleep',
          'stamina',
          'stillness',
        ],
      },
      {
        category: 'Peace, Order & Ease',
        words: [
          'Balance',
          'beauty',
          'calm',
          'decompression',
          'ease',
          'equanimity',
          'flow',
          'gentleness',
          'grace',
          'harmony',
          'lightness',
          'mental bandwidth',
          'order',
          'peace of mind',
          'relief',
          'quiet',
          'simplicity',
          'solitude',
          'spaciousness',
          'tranquility',
        ],
      },
      {
        category: 'Competence, Meaning & Contribution',
        words: [
          'Accomplishment',
          'challenge',
          'clarity of purpose',
          'competence',
          'contribution',
          'craft',
          'creativity',
          'discovery',
          'effectiveness',
          'excellence',
          'focus',
          'growth',
          'impact',
          'inspiration',
          'learning',
          'mastery',
          'mattering',
          'meaning',
          'momentum',
          'productivity',
          'progress',
          'purpose',
          'self-expression',
          'skill-building',
        ],
      },
      {
        category: 'Play, Humor & Vitality',
        words: [
          'Adventure',
          'aliveness',
          'celebration',
          'delight',
          'exploration',
          'fun',
          'humor',
          'joy',
          'laughter',
          'leisure',
          'novelty',
          'playfulness',
          'recreation',
          'refreshment',
          'relaxation',
          'stimulation',
          'variety',
          'wonder',
        ],
      },
    ],
  },
};

export const SAFETY_RECIPROCITY_GUIDE = {
  heading: 'Real-Time Reciprocity & Boundary Cues (Green / Yellow / Red)',
  intro:
    'Calibrate your energy to the cues in front of you rather than pushing your own agenda.',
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
      title: 'Physical Circuit Breaker & Slow Pace',
      cue: 'When jaw/chest tightens or speaking speed rises',
      script:
        '"Let me slow down for a second—this matters to me, and I want to make sure I actually hear what you\'re saying."',
    },
    {
      title: 'Emotion & Constraint Naming Before Facts',
      cue: 'When someone feels offended, hurt, or unheard',
      script:
        '"It sounds like that comparison landed pretty harshly, especially given how personal this topic is for your family. What part of that felt most off to you?"',
    },
    {
      title: '24-Hour Clear Expression + "No"-Oriented Request',
      cue: 'Before small friction turns into stored resentment',
      script:
        '"When calls come in during my morning focus block, I feel pulled in two directions because I want to actually be present when we talk. Would it be a problem if we saved catch-ups for after 5:00 PM?"',
    },
    {
      title: 'One-Sentence Ownership Without Shame Spiral',
      cue: 'Clean admission + immediate forward pivot',
      script:
        '"Hey, I realized I cut you off twice earlier when I was feeling rushed. That wasn\'t fair to you—I\'m here and listening now."',
    },
  ],
  personal: [
    {
      title: 'Warm Curiosity Opener (No Interviewing)',
      cue: 'Use their name + ask an open story prompt',
      script:
        '"Good to meet you, Maya. Teaching high-school design sounds hands-on—what kind of projects get your students most fired up?"',
    },
    {
      title: '3-Part Specific Appreciation (Zero Hook)',
      cue: 'Notice a concrete detail + the care/effort behind it',
      script:
        '"I love the color contrast you picked on that handmade mug—the glaze texture looks sharp."',
    },
    {
      title: 'Clean Reception (2-Second Landing)',
      cue: 'Pause, smile warmly, and let praise land without deflecting',
      script:
        '"Thanks, Elena—that means a lot. I had fun putting it together."',
    },
    {
      title: 'Situational Banter + Explicit Open Exit',
      cue: 'Light shared-moment remark + 100% freedom to decline',
      script:
        '"Running errands in this sideways rain? Okay, I respect the dedication. Hey, I\'ve gotta run, but I\'d love to grab coffee sometime next week if you\'re up for it—totally fine if your schedule\'s slammed."',
    },
  ],
  business: [
    {
      title: 'Warm Staff Greeting & Client Pipeline Opener',
      cue: 'Greet support staff by name; check their world before pitching',
      script:
        '"Before we jump into the scope, Priya, how is your Q2 pipeline shaping up?"',
    },
    {
      title: 'Hold Core Floor + Calibrated "How/What" Question',
      cue: 'Calm downward tone + collaborative milestone framing',
      script:
        '"Our Phase 1 fee reflects the upfront work required so downstream execution doesn\'t hit costly delays. If upfront cash flow is the main constraint, how could we structure milestone billing or multi-project terms so the numbers work for both of us?"',
    },
    {
      title: 'Conditional Value Trade (Milestone Pivot)',
      cue: 'Trade proven milestone volume or reduced scope, never vague promises',
      script:
        '"Once we complete three projects together over the year, that automatically unlocks our 15% partner rate on subsequent work."',
    },
    {
      title: 'Low-Pressure Check-In & Upfront Error Fix',
      cue: 'Operational anchor without chasing; one-sentence correction',
      script:
        '"No rush if the team is still reviewing—would it be a problem to confirm by Wednesday afternoon if you\'d like to hold next week\'s slot, just so I can schedule our crew?"',
    },
  ],
};
