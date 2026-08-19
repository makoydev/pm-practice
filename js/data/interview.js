/* Interview Prep — behavioral & situational questions with model-answer guidance,
 * personalized around Michael's background:
 *   - Infinit-O / League (B2B health-tech, North America): sole engineer & delivery owner
 *     on a platform previously run by ~30 engineers; owns Jira backlog, releases, and
 *     client product-owner communication end to end. Docs cut onboarding time 50%.
 *   - Accenture / UBS (private banking): promoted Analyst -> Lead in first year; led a
 *     cross-functional team of 7 across three programmes; set code-review standards.
 *   - Irithm (NZ SaaS startup): hybrid "Product Engineer & Project Manager" title.
 *   - Concentrix (critical-infrastructure BPO): ops coordination, preventive maintenance.
 *   - PMP (2026); SMU Industry Graduate Diploma in GenAI, LLMs & AI Governance (in progress);
 *     PDPA / IMDA Model AI Governance / NIST AI RMF fluency.
 *
 * Format: { id, category, question, modelAnswer, cvHook, sgNote (optional) }
 * cvHook = which of YOUR real experiences to mine for this question.
 */

var INTERVIEW_QUESTIONS = [
  {
    id: "tell-me-about-yourself",
    category: "Opening",
    question: "Tell me about yourself.",
    modelAnswer: "Structure: present → past → future, 90 seconds max. A version built from your CV:\n\n'I'm a PMP-certified technical delivery lead with six-plus years across health-tech, private banking, and SaaS. Right now I own end-to-end delivery for a B2B health-tech platform serving Fortune-tier employer clients — I run the backlog, estimation, release priorities, and stakeholder communication with the client's product owners directly. Before that, at Accenture, I was promoted to lead within my first year and ran delivery for a cross-functional team of seven across three programmes for UBS private banking. Across those roles the pattern is clear: the delivery half — coordination, stakeholders, risk — is where I create the most value and what I enjoy most. I've formalized that with the PMP, and I'm now moving into project management full time.'\n\nEnd pointed at THEIR role, not your history: one sentence on why this job is the natural next step.",
    cvHook: "Lead with League (current, sole delivery owner) and UBS (team of 7, three programmes). Leave Irithm and Concentrix for follow-ups — cramming all four jobs into the opener buries the headline. One clause on the SMU AI-governance diploma if the company is AI-curious.",
    sgNote: "SG interviews tend to be slightly more formal than US-style ones; keep the opener tight and credential-forward — PMP carries real weight here, mention it in the first sentence. Salary expectations are commonly asked directly in the first HR screen; have a researched range ready and state it without apology. Your in-progress SMU GenAI/AI-governance diploma is a genuine 2026 differentiator — worth one clause even in the opener."
  },
  {
    id: "why-transition",
    category: "Transition",
    question: "Why are you moving from engineering to project management? (Often implied: 'will you regret leaving the code?')",
    modelAnswer: "The interviewer is screening for two risks: that you're fleeing engineering (burnout hire) or that you'll drift back (retention risk). Your CV kills both.\n\n(1) Evidence you've ALREADY been doing it: 'At League I run the backlog, estimation, release priorities, and client stakeholder communication end to end — the delivery role in all but title. At UBS I led a team of seven across three programmes.'\n(2) The pull is a long arc, not a whim: 'I took a hybrid product/project management title back in 2020 at a startup, and every role since has moved me further toward delivery ownership. The PMP was me making it official.'\n(3) The elephant: 'I still love technology — that's an asset. I can read an architecture diagram, smell a bad estimate, and earn engineers' trust. But I've done the both-halves role for years, and the delivery half is consistently where I make the bigger difference.'\n\nAvoid anything that sounds like 'I got tired of coding' — your story genuinely isn't that, so don't let a lazy phrasing imply it.",
    cvHook: "Your arc is unusually coherent: mechanical engineering → retrained in web dev (4.0 GPA, capstone project leader) → promoted to lead within a year at Accenture → sole delivery owner at League. Tell it as 'each step moved me closer to delivery ownership' — it preempts the is-this-a-whim worry before it's asked.",
    sgNote: "Engineering-to-PM transitions are well understood in SG, especially in banking/financial services — and you have UBS private banking on your CV, which makes DBS, OCBC, UOB, and Standard Chartered delivery roles your straightest line. Position as 'technical delivery manager', not generic PM; it commands better offers here."
  },
  {
    id: "engineer-credibility",
    category: "Transition",
    question: "As a former engineer, how will you avoid doing the team's technical work or second-guessing your tech lead?",
    modelAnswer: "This tests whether you understand the role boundary. You have receipts:\n\n(1) Name the temptation honestly — 'it's real, and I've already managed it as a lead.'\n(2) The proof: 'At UBS I set the code-review standards, but the team of seven owned the code. My job was decisions, dependencies, and release readiness — and the delivery ran better when I stayed in that lane.'\n(3) The behavior: 'When I have a technical concern, I raise it as a question to the owner — walk me through how this handles X — not a verdict. If I'm still worried, I bring in a neutral senior engineer rather than arbitrating myself.'\n\nClose with the scaling logic: 'A PM in the debugger is a PM not managing risk. I know exactly what the debugger costs because I've lived in it.'",
    cvHook: "Expect a follow-up unique to your CV: 'at League you're the SOLE engineer — can you really let go of the code?' Prepare it: League proves you can carry both halves under pressure; the PMP and this move are you deliberately choosing the half that scales. Said calmly, that follow-up becomes your best moment in the interview.",
    sgNote: null
  },
  {
    id: "failed-project",
    category: "Behavioral",
    question: "Tell me about a project that failed or went badly. What happened and what did you learn?",
    modelAnswer: "STAR with the emphasis on A and the learning. Pick a REAL failure with your fingerprints on it — 'my only weakness is perfectionism' style non-failures are an instant red flag.\n\nStructure: Situation and stakes briefly. What went wrong and — critically — YOUR contribution ('I accepted an aggressive date without validating estimates,' 'I saw the risk and didn't escalate hard enough'). What you did once it was clear (honest replan, hard conversation). Then the learning as a CHANGED BEHAVIOR you still practice: 'Since then, I never present a date without a confidence level and the top three things that could break it.'\n\nInterviewers grade: ownership without self-flagellation, and evidence the lesson stuck.",
    cvHook: "Your CV is all wins — interviewers will notice, so bring honest material. Candidates to mine: the League handover (a platform built by ~30 engineers landing on one — what broke or nearly broke before your documentation and triage systems caught up?), a UBS release that slipped or a feature that missed the mark before the redesign, or an Irithm bet that flopped before the UX rework. Pick the one where YOUR call was part of the problem.",
    sgNote: null
  },
  {
    id: "difficult-stakeholder",
    category: "Behavioral",
    question: "Tell me about a time you managed a difficult stakeholder.",
    modelAnswer: "Trap to avoid: a story where the stakeholder was simply wrong and you won. That reads as 'I'm difficult.'\n\nStrong shape: a stakeholder whose behavior threatened delivery (slow approvals, shifting priorities, public criticism) → you sought to understand their pressure first (usually they're squeezed by something invisible) → you changed the MECHANISM, not the person (different update format, a standing 1:1, giving them wins to report upward) → relationship and delivery both improved.\n\nThe money line interviewers listen for: 'I realized their behavior made sense from where they sat' — empathy plus systems thinking, which is what stakeholder questions actually probe.",
    cvHook: "You have daily client-facing material: League's product owners (vendor-client dynamics, a North America timezone gap, multi-million contract pressure) or UBS business stakeholders in private banking. Vendor-side stories land especially well — they show you influencing people you can never overrule.",
    sgNote: null
  },
  {
    id: "no-authority",
    category: "Behavioral",
    question: "Tell me about a time you had to get results from people who didn't report to you.",
    modelAnswer: "This is THE project management question — PMs almost never have line authority. You can open with a line most candidates can't:\n\n'My entire delivery career has been influence without authority — I've been vendor-side at Accenture serving UBS and at Infinit-O serving League. My stakeholders were client product owners and business leads I could never overrule.'\n\nThen one concrete STAR: a cross-team or client-side dependency, their priorities differed → your toolkit: made the ask specific and small, connected it to THEIR goals, made status visible so slippage had social cost, gave public credit generously, escalated only with a specific decision request after working level was exhausted.\n\nName the toolkit explicitly — reciprocity, aligned incentives, transparency, relationships banked early. They want a SYSTEM for influence, not charm.",
    cvHook: "Vendor-side is your superpower here: Accenture→UBS and Infinit-O→League means you've NEVER had authority over your stakeholders. Also good: coordinating dependencies across UBS teams for three concurrent programmes. Say the 'influence without authority is my whole career' line — it reframes your vendor background as PM training.",
    sgNote: null
  },
  {
    id: "competing-priorities",
    category: "Behavioral",
    question: "Describe a time you had to manage multiple competing priorities or projects at once.",
    modelAnswer: "They're probing for a repeatable prioritization system, not heroics about working weekends.\n\nYou live this daily: 'At League I'm the sole delivery owner — features, defects, and platform reliability all compete for the same capacity: mine. So I run an explicit triage system: reliability and data-integrity issues first, then contractual commitments, then features by client-stated value. The client product owners see the sequenced backlog, so when something jumps the queue, THEY made that call with the trade-off visible.'\n\nAdd the UBS version for scale: three concurrent programmes, one team of seven — same principle, bigger board.\n\nStrong closer: 'Overcommitting quietly is the worst option — saying \"yes to both\" with one team is really saying no to one of them without telling them.'",
    cvHook: "This is your daily reality at League — one engineer, multi-million contract, features vs defects vs reliability. Describe your ACTUAL Jira triage mechanics; the specificity is what convinces. UBS (three programmes in parallel) is your scale story if they want a team-level example.",
    sgNote: null
  },
  {
    id: "bad-news",
    category: "Behavioral",
    question: "Tell me about a time you had to deliver bad news to a client or executive.",
    modelAnswer: "Formula they're listening for: early, direct, with options.\n\nSTAR shape: what broke and the stakes → you told them FAST ('bad news ages badly' — say the phrase, it lands) → you brought 2–3 costed options with a recommendation, converting the meeting from blame to decision-making → the relationship afterward was stronger because they learned they could trust your reporting.\n\nDetail that elevates it: you told your own management BEFORE the client heard it elsewhere — no one important learned bad news from someone else. Managing the ORDER of who hears what is senior-PM craft.",
    cvHook: "As sole owner at League, every production defect or slipped release was yours to communicate — pick one with real client impact (claims/payments = money and health data, so stakes are easy to convey). Include the vendor-side detail: you briefed Infinit-O management before the client call. UBS also works: banking releases have compliance stakes SG interviewers instantly respect.",
    sgNote: null
  },
  {
    id: "scope-creep-interview",
    category: "Situational",
    question: "How do you handle scope creep? Give me a real example.",
    modelAnswer: "Show a SYSTEM plus a story.\n\nThe system — describe your actual League mechanics: every client request becomes a ticket, gets scoped and estimated, and lands in the sequenced backlog where the product owners see what it displaces. Never a flat no, never a quiet yes — 'happy to; here's the impact, you choose.'\n\nThe story: a time small asks accumulated, you made the aggregate cost visible ('these nine small requests total six weeks'), and the CLIENT chose what to cut or fund.\n\nKey phrase: 'Scope creep isn't a client behavior problem, it's a process visibility problem — people ask for free things when nobody shows them the price tag.'",
    cvHook: "You own this conversation directly with League's product owners — describe the real ticket→estimate→resequence flow. If you don't yet have the 'aggregate cost' story, start a change log this week; you'll have the story within a month, and 'I keep a running change log' is itself a strong answer.",
    sgNote: null
  },
  {
    id: "estimate-pressure",
    category: "Situational",
    question: "Your management wants the project done in half the time your team estimated. What do you do?",
    modelAnswer: "Show you neither cave nor stonewall — you negotiate with data.\n\n(1) Understand the driver: is the date real (regulatory, market window, contract) or aspirational? The answer changes everything.\n(2) Offer the levers honestly: scope (what CAN we ship by then — usually the real answer), phasing (MVP then increments), resources (helps less than people hope — cite Brooks's law knowingly), risk acceptance (documented).\n(3) The line you won't cross: committing to a date you believe is fiction. 'I'll always find the best achievable answer, but I won't sign the team up for a plan I don't believe — that just moves the disappointment to the worst possible time.'\n\nThat last sentence, delivered calmly, is often the moment interviews turn.",
    cvHook: "You have unusual credibility here: at League you estimate ALONE for Fortune-tier clients — no team consensus to hide behind, and you're personally held to every number. Tell a story of defending (or re-scoping around) an estimate under client pressure. Mention how being the person who also BUILDS it taught you where padding hides and where it doesn't.",
    sgNote: null
  },
  {
    id: "methodology-choice",
    category: "Methodology",
    question: "Agile or waterfall — which do you prefer, and how do you choose?",
    modelAnswer: "The trap: being an ideologue for either. The answer that lands: 'I choose based on uncertainty and cost of change.'\n\nHigh requirement uncertainty + cheap iteration = agile. Stable requirements + expensive change = predictive. Most real projects: hybrid — predictive governance and milestones outside, agile delivery inside.\n\nYou've lived the full spectrum — say so: 'At UBS I delivered inside private-banking governance — release gates, compliance sign-offs, hard dependency management — with agile execution inside the gates. At Irithm I did pure startup agile, shipping weekly against founder feedback. At League I run Scrum against contractual commitments. The methodology is a tool; the constraint profile picks it.'\n\nWith your PMP + that range, you hold no religion — exactly the senior posture.",
    cvHook: "Your contrast IS your answer: UBS (governance-gated banking) vs Irithm (startup agile) vs League (Scrum against contracts). One sentence on each beats ten minutes of theory.",
    sgNote: "Many SG enterprises — banks and government projects especially — run hybrid or predictive-with-agile-inside delivery, with real governance gates (and for government work, GovTech frameworks and vendor management). Your UBS experience is direct evidence you deliver well inside governance — say 'gates' and 'release readiness' out loud; it's an asset here, not a confession."
  },
  {
    id: "first-90-days",
    category: "Situational",
    question: "What would your first 30/60/90 days look like if we hired you?",
    modelAnswer: "Answer with your League onboarding — you've actually run this play under worse conditions than they're offering:\n\n'I can tell you what I actually did when I inherited a production platform that ~30 engineers had built and left. First 30 days: listen and map — where the risk lived, what the client actually cared about, what was true versus what the handover docs claimed. Deliberately changed very little. By 60: stabilized the highest-risk areas and started structured documentation. By 90: delivery cadence running, and the documentation had cut contributor onboarding time by half.\n\nHere, with an actual team, the same shape: 30 days listening — stakeholders, project health with evidence not decks, team 1:1s, how decisions really get made. By 60: an honest assessment shared with my manager, quick wins on the worst friction. By 90: owning delivery fully with reliable reporting.'\n\nKey signal: humility before change — 'first understand why it is the way it is.'",
    cvHook: "The League handover (30 engineers → you, then onboarding time −50% via your documentation) is a genuinely rare 90-days story: it's not hypothetical, it has a number, and it shows listening-before-changing. Lead with it every time this question appears.",
    sgNote: null
  },
  {
    id: "conflict-team",
    category: "Behavioral",
    question: "Tell me about a time you handled conflict within your team.",
    modelAnswer: "Choose interpersonal or priority conflict — not a purely technical dispute (that has a different answer).\n\nSTAR shape: two people/factions, real delivery impact → you addressed it EARLY and directly (naming the pattern privately with each side; conflict ignored compounds like debt) → you moved the fight from people to criteria ('what would have to be true for each option to win?') → resolution plus relationship repair afterward.\n\nWhat they're grading: do you avoid conflict (bad), enjoy it (worse), or treat it as normal project material handled promptly and fairly (correct). Include 'I don't let things fester' — backed by the story proving it.",
    cvHook: "Mine the UBS team of 7 — four backend, two frontend, one QA across three concurrent programmes guarantees priority collisions and review friction. A disagreement over the code-review standards you introduced also works well: you changed how people worked, someone pushed back, and you had to win them over rather than outrank them.",
    sgNote: null
  },
  {
    id: "risk-example",
    category: "Situational",
    question: "How do you manage risk? Walk me through your actual practice, not the textbook.",
    modelAnswer: "With a PMP, your risk (ha) is sounding like the textbook. Answer with PRACTICE:\n\n'A living register with named owners and dates — reviewed every status cycle, not written at kickoff and embalmed. For top risks, an agreed tripwire: the observable event that triggers the response, so we act on signal rather than debating whether it's bad enough yet. And I budget contingency explicitly rather than padding estimates secretly.'\n\nThen make it yours: 'I've delivered in environments where risk is regulated, not optional — private banking data at UBS, health claims and payments at League. It's also why I went deep on AI governance: redaction pipelines, audit logging, human-in-the-loop controls are risk responses, just for a new class of risk.'\n\nEnd with: 'The register isn't the deliverable — the conversations it forces are.'",
    cvHook: "Your regulated-environment record (UBS private banking, League PHI/claims/payments) plus the AI-governance portfolio (redaction, audit logging, human-in-the-loop, NIST AI RMF) lets you answer this at a level most PM candidates can't touch. Connect them explicitly: 'risk thinking is why I gravitated to AI governance.'",
    sgNote: "Risk and compliance language lands especially well in SG's dominant PM market (financial services): MAS awareness, audit trails, change advisory boards. You can go further than most — PDPA and IMDA's Model AI Governance Framework are on your CV. If you interview at a bank or anywhere touching AI, expect a regulatory-constraint question; you're unusually armed for it."
  },
  {
    id: "why-pm-not-po",
    category: "Transition",
    question: "Why project management rather than product management or engineering management?",
    modelAnswer: "Know the distinction crisply: Product decides WHAT and WHY. Engineering management owns the PEOPLE and the craft. Project/delivery management owns the HOW and WHEN — turning intent into coordinated execution.\n\nYou can answer from actual experience with all three:\n\n'I've genuinely sampled each. At Irithm my title was literally Product Engineer and Project Manager — I did the product half and learned I'm strongest making complex delivery LAND, not placing roadmap bets. At Accenture I led seven engineers, so I've done the people-leadership half too — and still found the delivery work was where I did my best thinking. What I keep choosing, role after role, is the coordination, the risk work, the stakeholder alignment. I want the job where that's the center.'\n\nThat 'I tried all three and keep choosing delivery' framing is far stronger than arguing abstractly.",
    cvHook: "The Irithm hybrid title is your proof you've TRIED product; the UBS team of 7 is your proof you've tried people leadership. 'I've sampled all three and keep choosing delivery' — no other answer to this question is as credible as one with receipts.",
    sgNote: null
  },
  {
    id: "questions-for-us",
    category: "Closing",
    question: "Do you have any questions for us?",
    modelAnswer: "Always. 'No questions' reads as low interest. Strong PM-candidate questions:\n\n• 'How do projects get prioritized and killed here — and when did you last kill one?' (governance maturity)\n• 'What does the PM role own here vs product and engineering leads?' (role clarity — hugely variable)\n• 'What happened to the last project that went badly — how did the organization respond?' (blame culture detector)\n• 'What would the best PM you've worked with here do that others don't?' (their actual bar)\n\nPick 2–3. Their answers also tell YOU whether to take the job — a company that can't answer the kill-decision question has projects that never die, and you'd inherit them.",
    cvHook: "Add one only you can ask well: 'How is AI changing delivery here — are PMs involved in AI governance and adoption?' With the SMU diploma and IMDA/PDPA/NIST fluency, whatever they answer, the follow-up conversation is yours to win — and it plants your differentiator in their memory at the exact moment interviews are decided.",
    sgNote: "Also useful in SG: ask about delivery org structure — in-house vs vendor-heavy. You've worked vendor-side at both Accenture and Infinit-O, so if they're SI-dependent (many SG enterprises deliver through vendors like Accenture and NCS), you understand both chairs at the table — say so. Notice periods in SG are commonly 1–3 months; be ready to state yours precisely."
  }
];
