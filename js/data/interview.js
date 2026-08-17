/* Interview Prep — behavioral & situational questions with model-answer guidance.
 * Format: { id, category, question, modelAnswer, sgNote (optional) }
 * Model answers are frameworks + examples to adapt, not scripts to memorize.
 */

var INTERVIEW_QUESTIONS = [
  {
    id: "tell-me-about-yourself",
    category: "Opening",
    question: "Tell me about yourself.",
    modelAnswer: "Structure: present → past → future, 90 seconds max.\n\nFor your profile: 'I'm a software engineering lead who's been running project delivery alongside the technical work — I hold a PMP and currently lead [team size] engineers while managing [type] projects end to end: planning, stakeholders, delivery. What I've discovered is that the parts of the job that energize me most are the coordination, the stakeholder work, and getting a team unblocked — which is why I'm moving into project management full time. I'm looking for a role where that's the whole job, and my engineering background means I can go deep with technical teams without needing a translator.'\n\nKey: frame the transition as moving TOWARD something you've already been doing and proven at, not escaping engineering."
  },
  {
    id: "why-transition",
    category: "Transition",
    question: "Why are you moving from engineering to project management? (Often implied: 'will you regret leaving the code?')",
    modelAnswer: "The interviewer is screening for two risks: that you're fleeing engineering (burnout hire) or that you'll drift back (retention risk). Kill both.\n\nStructure: (1) evidence you've ALREADY been doing PM work and delivering results — name a project you led, its outcome; (2) what specifically pulls you: seeing the whole board, multiplying a team's output rather than your own; (3) address the elephant: 'I still enjoy technology — that's an asset. I can read an architecture diagram, smell a bad estimate, and earn engineers' trust. But I've had roles where I did both, and I consistently found the leadership half was where I made the bigger difference.'\n\nAvoid: anything that sounds like 'I got tired of coding.'"
  },
  {
    id: "engineer-credibility",
    category: "Transition",
    question: "As a former engineer, how will you avoid doing the team's technical work or second-guessing your tech lead?",
    modelAnswer: "This tests whether you understand the role boundary. Strong answer has three parts:\n\n(1) Name the temptation honestly — 'it's real, and I've already had to manage it as a lead.'\n(2) The principle: 'The tech lead owns the how; I own the what, when, and who needs to know. My engineering background is for asking better questions, not overriding answers.'\n(3) A concrete behavior: 'When I have a technical concern, I raise it as a question to the owner — walk me through how this handles X — rather than a verdict. If I'm still worried, I bring in a neutral senior engineer rather than arbitrating myself.'\n\nBonus: mention that staying out of the code is also how you scale — a PM debugging is a PM not managing risk."
  },
  {
    id: "failed-project",
    category: "Behavioral",
    question: "Tell me about a project that failed or went badly. What happened and what did you learn?",
    modelAnswer: "STAR with the emphasis on A and the learning. Pick a REAL failure with your fingerprints on it — 'my only weakness is perfectionism' style non-failures are an instant red flag.\n\nStructure: Situation and stakes briefly. What went wrong and — critically — YOUR contribution to it ('I accepted an aggressive date without validating estimates,' 'I saw the risk and didn't escalate hard enough'). What you did once it was clear (honest replan, hard conversation). Then the learning as a CHANGED BEHAVIOR you still do: 'Since then, I never present a date without a confidence level and the top 3 things that could break it.'\n\nInterviewers grade: ownership without self-flagellation, and evidence the lesson stuck."
  },
  {
    id: "difficult-stakeholder",
    category: "Behavioral",
    question: "Tell me about a time you managed a difficult stakeholder.",
    modelAnswer: "Trap to avoid: a story where the stakeholder was simply wrong and you won. That reads as 'I'm difficult.'\n\nStrong shape: a stakeholder whose behavior threatened the project (bypassing process, blocking approvals, public criticism) → you sought to understand their pressure first (usually they're squeezed by something invisible) → you changed the mechanism, not the person (different update format, a standing 1:1, giving them wins to report upward) → relationship and delivery both improved.\n\nThe money line interviewers listen for: 'I realized their behavior made sense from where they sat' — it signals empathy plus systems thinking, the two traits stakeholder questions actually probe."
  },
  {
    id: "no-authority",
    category: "Behavioral",
    question: "Tell me about a time you had to get results from people who didn't report to you.",
    modelAnswer: "This is THE project management question — PMs almost never have line authority.\n\nSTAR example shape: cross-team dependency, their priorities differed from yours → your influence toolkit: made the ask specific and small, connected it to THEIR goals ('this unblocks the thing your director cares about'), made status visible so slippage had social cost, gave public credit generously, and escalated only with a specific decision request after working level was exhausted.\n\nName the toolkit explicitly — reciprocity, aligned incentives, transparency, relationships banked before you need them. Interviewers want to hear you have a SYSTEM for influence, not just charm."
  },
  {
    id: "competing-priorities",
    category: "Behavioral",
    question: "Describe a time you had to manage multiple competing priorities or projects at once.",
    modelAnswer: "They're probing for a repeatable prioritization system, not heroics about working weekends.\n\nStructure: the collision (two urgent things, one team) → your framework: impact/cost-of-delay assessment, who owns each priority, what's truly deadline-bound vs merely loud → the key move: making the trade-off VISIBLE to the owners and getting the call made at the right level rather than silently absorbing both → the outcome and what the losing priority got (a date, not a shrug).\n\nStrong closer: 'The lesson I've internalized: overcommitting quietly is the worst option — saying \"yes to both\" with one team is really saying no to one of them without telling them.'"
  },
  {
    id: "bad-news",
    category: "Behavioral",
    question: "Tell me about a time you had to deliver bad news to a client or executive.",
    modelAnswer: "Formula they're listening for: early, direct, with options.\n\nSTAR shape: what broke and the stakes → you told them FAST (bad news ages badly — say this phrase, it lands) → you brought 2–3 costed options with a recommendation, converting the meeting from blame to decision-making → the relationship afterward was stronger because they learned they could trust your reporting.\n\nDetail that elevates the story: you told your sponsor BEFORE the client / your boss before their boss — no one important learned bad news from someone else. Managing the ORDER of who hears what is senior-PM craft."
  },
  {
    id: "scope-creep-interview",
    category: "Situational",
    question: "How do you handle scope creep? Give me a real example.",
    modelAnswer: "Show a SYSTEM plus a story.\n\nThe system: clear baseline everyone signed; every request — however small — gets a cheerful 'yes, let's assess the impact' (never a flat no, never a quiet yes); impact goes to whoever owns the trade-off; a change log so accumulation is visible.\n\nThe story: pick one where small requests were accumulating, you made the aggregate cost visible ('these 9 small asks total 6 weeks'), and the client/sponsor themselves chose what to cut or fund. \n\nKey phrase: 'Scope creep isn't a client behavior problem, it's a process visibility problem — people ask for free things when nobody shows them the price tag.'"
  },
  {
    id: "estimate-pressure",
    category: "Situational",
    question: "Your management wants the project done in half the time your team estimated. What do you do?",
    modelAnswer: "Show you neither cave nor stonewall — you negotiate with data.\n\n(1) Understand the driver: is the date real (regulatory, market window, contract) or aspirational? The answer changes everything.\n(2) Offer the levers honestly: scope (what CAN we ship by then — usually the real answer), phasing (MVP then increments), resources (helps less than people hope — say Brooks's law knowingly), risk acceptance (documented).\n(3) The line you won't cross: committing the team to a date you believe is fiction. 'I'll always find the best achievable answer, but I won't sign the team up for a plan I don't believe — that just moves the disappointment to the worst possible time.'\n\nThat last sentence, delivered calmly, is often the moment interviews turn."
  },
  {
    id: "methodology-choice",
    category: "Methodology",
    question: "Agile or waterfall — which do you prefer, and how do you choose?",
    modelAnswer: "The trap: being an ideologue for either. The answer that lands: 'I choose based on uncertainty and cost of change.'\n\nHigh requirement uncertainty + cheap iteration = agile (software products, anything needing user feedback). Stable requirements + expensive change = predictive (regulatory deliverables, hard integrations, physical dependencies). Most real projects: hybrid — predictive governance and milestones outside, agile delivery inside.\n\nThen ground it: one sentence on a project where you deliberately chose (or mixed) approaches and why. With your PMP + engineering background, you can credibly say you've delivered in both and hold no religion — that's exactly the senior posture."
  },
  {
    id: "first-90-days",
    category: "Situational",
    question: "What would your first 30/60/90 days look like if we hired you?",
    modelAnswer: "First 30: listen and map — stakeholders (who owns what, who's worried about what), project health with evidence not decks, team 1:1s, understand how decisions actually get made here. Deliberately make few changes.\n\nBy 60: an honest assessment of the portfolio/project state shared with your manager; quick wins on the worst friction (usually meeting load, unclear priorities, or an unmanaged risk); cadences and reporting working.\n\nBy 90: owning delivery fully, a risk register that's actually used, stakeholders getting reliable communication, and one or two structural improvements underway.\n\nKey signal: humility before change. New managers who reorganize in week 2 based on pattern-matching from their last job are a known failure mode — interviewers reward 'first understand why it is the way it is.'"
  },
  {
    id: "conflict-team",
    category: "Behavioral",
    question: "Tell me about a time you handled conflict within your team.",
    modelAnswer: "Choose interpersonal or priority conflict — not a purely technical dispute (that has a different answer).\n\nSTAR shape: two people/factions, real delivery impact → you addressed it EARLY and directly (naming the pattern privately with each side; conflict ignored compounds like debt) → you moved the fight from people to criteria ('what would have to be true for each option to win?') → resolution plus the relationship repair afterward.\n\nWhat they're grading: do you avoid conflict (bad), enjoy it (worse), or treat it as normal project material handled promptly and fairly (correct). Include the phrase 'I don't let things fester' — backed by the story proving it."
  },
  {
    id: "risk-example",
    category: "Situational",
    question: "How do you manage risk? Walk me through your actual practice, not the textbook.",
    modelAnswer: "With a PMP, your risk (ha) is sounding like the textbook. Answer with PRACTICE:\n\n'A living register with named owners and dates — reviewed in every status cycle, not written once at kickoff and embalmed. For the top risks, an agreed tripwire: the observable event that triggers the response plan, so we act on signal rather than debating whether it's bad enough yet. And I budget contingency explicitly rather than padding estimates secretly.'\n\nThen ONE story: a risk you caught early because the register was alive, the tripwire fired, the response was ready, impact contained. End with: 'The register isn't the deliverable — the conversations it forces are.'"
  },
  {
    id: "why-pm-not-po",
    category: "Transition",
    question: "Why project management rather than product management or engineering management?",
    modelAnswer: "Know the distinction crisply — confusing them is a red flag for a career changer:\n\nProduct decides WHAT and WHY (market, users, roadmap). Engineering management owns the PEOPLE and the craft (careers, hiring, technical standards). Project/delivery management owns the HOW and WHEN — turning intent into coordinated execution across teams, managing risk, dependencies, stakeholders.\n\nYour answer: 'I've done slices of all three as a lead. The delivery slice is where I'm strongest and happiest — I like being the person who makes a complex thing land: the coordination, the risk work, the stakeholder alignment. I want the version of the job where that's the center, not the margin.'\n\nHave a genuine reason ready for 'not EM' since you led engineers — e.g. you prefer owning outcomes across teams over owning careers within one."
  },
  {
    id: "questions-for-us",
    category: "Closing",
    question: "Do you have any questions for us?",
    modelAnswer: "Always. 'No questions' reads as low interest. Strong PM-candidate questions:\n\n• 'How do projects get prioritized and killed here — and when did you last kill one?' (governance maturity)\n• 'What does the PM role own here vs product and engineering leads?' (role clarity — hugely variable between companies)\n• 'What happened to the last project that went badly — how did the organization respond?' (blame culture detector)\n• 'What would the best PM you've worked with here do that others don't?' (their actual bar)\n\nPick 2–3. Their answers also tell YOU whether to take the job — a company that can't answer the kill-decision question has projects that never die, and you'd inherit them."
  }
];

/* Singapore-market notes attached where local context genuinely differs. */
INTERVIEW_QUESTIONS[0].sgNote = "SG interviews tend to be slightly more formal than US-style ones; keep the opener tight and credential-forward — PMP carries real weight here, mention it early. Salary expectations are commonly asked directly and early in SG (often by HR in the first screen); have a researched range ready and state it without apology.";
INTERVIEW_QUESTIONS[1].sgNote = "In SG, engineering-to-PM transitions are common and well understood, especially in banking/financial services, where technical delivery managers are in constant demand (DBS, OCBC, UOB, Standard Chartered, plus fintechs like Grab and Sea). Positioning yourself as a 'technical PM / delivery manager' rather than generic PM typically commands better offers.";
INTERVIEW_QUESTIONS[10].sgNote = "Many SG enterprises — banks and government projects especially — run hybrid or predictive-with-agile-inside delivery, with real governance gates (and for government work, GovTech frameworks and vendor management). Expressing comfort with governance-heavy environments is an asset here, not a confession.";
INTERVIEW_QUESTIONS[13].sgNote = "Risk and compliance language lands especially well in SG's dominant PM job market (financial services): MAS regulatory awareness, audit trails, change advisory boards. If you interview at a bank, expect a question about delivering under regulatory constraints — prepare one story that touches compliance or audit.";
INTERVIEW_QUESTIONS[15].sgNote = "Also useful in SG: ask about the delivery org structure (in-house vs vendor-heavy — many SG enterprises deliver through SI vendors like Accenture/NCS, and the PM job differs hugely between managing your own team vs managing vendors). Notice periods in SG are commonly 1–3 months; be ready to state yours precisely.";
