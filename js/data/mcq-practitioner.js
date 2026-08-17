/* Practitioner MCQ — day-to-day PM judgment.
 * Format: { topic, question, options[4], answer (index), explanation }
 */

var MCQ_PRACTITIONER = [
  {
    topic: "Status reporting",
    question: "Your project is trending 2 weeks late, but you have a recovery idea you haven't validated yet. The steering committee meets tomorrow. What do you report?",
    options: [
      "Green — you'll likely recover, no need to alarm anyone",
      "Amber — state the 2-week exposure, the recovery option, and when you'll confirm it",
      "Red — always report the worst case to be safe",
      "Skip the schedule slide this week and focus on achievements"
    ],
    answer: 1,
    explanation: "Report the truth with a plan attached: 'trending 2 weeks late, recovery option X under assessment, decision by Friday.' Watermelon reporting (green outside, red inside) is the fastest way to lose credibility — and a steering committee that learns bad news late feels ambushed. Crying red without cause is the opposite failure: you burn escalation capital you'll need later. Amber-with-a-plan shows control."
  },
  {
    topic: "Escalation",
    question: "A dependency team has missed two commitments to you and their lead has stopped replying to messages. You escalate. What makes an escalation effective rather than political?",
    options: [
      "CC'ing both teams' directors on a detailed history of the failures",
      "A specific ask, the project impact, and evidence you tried to resolve it at working level first",
      "Waiting one more cycle so the pattern is undeniable",
      "Raising it verbally to your sponsor so nothing is in writing"
    ],
    answer: 1,
    explanation: "Good escalation = a decision request, not a complaint. 'I need X by date Y; without it, milestone Z slips 3 weeks; I've tried A and B at working level.' Escalating without a specific ask forces executives to invent a solution; escalating without having tried working-level makes you look like you skipped steps. Done this way, escalation is a normal project tool — most new PMs escalate too LATE because it feels like failure. It isn't; it's routing a decision to where the authority lives."
  },
  {
    topic: "Scope",
    question: "During UAT, the client insists a missing feature was 'always part of the deal'. Your requirements doc doesn't include it, but it's genuinely ambiguous. Best move?",
    options: [
      "Point to the signed doc and refuse — precedent matters",
      "Build it quietly to keep the client happy",
      "Acknowledge the ambiguity, assess the cost, and negotiate — e.g. trade it against remaining change budget or lower-value scope",
      "Escalate to legal to interpret the contract"
    ],
    answer: 2,
    explanation: "When the document is genuinely ambiguous, weaponizing it damages the relationship AND you might lose the argument anyway. The PM move: acknowledge the gap honestly, size the work, then negotiate — trade against contingency, change budget, or scope the client values less. Going to legal first turns a solvable delivery conversation into a dispute. Save the hard contractual line for cases where the doc is clearly on your side and the ask is large."
  },
  {
    topic: "Prioritization",
    question: "Two stakeholders each insist their deliverable is the top priority, and you can only staff one this sprint. Neither will back down. What do you do?",
    options: [
      "Split the team 50/50 so both make some progress",
      "Pick the one whose stakeholder is more senior",
      "Make the trade-off visible — cost of delay for each — and get the decision from whoever owns the priority call (sponsor/product owner)",
      "Ask the team which they'd rather build"
    ],
    answer: 2,
    explanation: "Splitting the team is the trap — two half-finished deliverables usually deliver zero value and both stakeholders stay unhappy. The PM's job isn't to secretly pick a winner; it's to make the trade-off explicit (cost of delay, dependencies, risk) and route it to the person with authority to choose. That keeps the decision durable — when the losing stakeholder complains, it was the sponsor's documented call, not your favoritism."
  },
  {
    topic: "Budget",
    question: "Halfway through, your project has spent 60% of budget but delivered only 40% of planned value (EV). CPI = 0.67. What does this tell you and what do you do first?",
    options: [
      "You're fine — spending fast means the team is working hard",
      "Every dollar buys ~67 cents of planned work; find the cause before forecasting, because the fix depends on why",
      "Immediately request a budget increase of 50%",
      "Cut scope by 20% to rebalance"
    ],
    answer: 1,
    explanation: "CPI 0.67 means you're getting 67 cents of value per dollar — a serious overrun signal. But the FIRST move is diagnosis, not remedy: is it a one-off (a hard task now done), a bad baseline (estimates were fantasy), or systemic (rework, churn, hidden complexity)? EAC math and the recovery plan differ completely by cause. Walking into the sponsor with a number but no cause invites the question you can't answer: 'will it happen again?'"
  },
  {
    topic: "Meetings",
    question: "Your weekly status meeting has 12 attendees, runs 60 minutes, and mostly consists of people reading out updates. What's the highest-leverage fix?",
    options: [
      "Extend to 90 minutes so there's time for discussion",
      "Move updates to async (written before the meeting); use the meeting only for decisions, blockers, and risks",
      "Make attendance optional so only engaged people come",
      "Rotate the chairing duty so people stay invested"
    ],
    answer: 1,
    explanation: "Status broadcast is what documents are for; meetings are for the things that need live interaction — decisions, conflicts, blockers. The pattern: updates written by Tuesday EOD, meeting agenda built from exceptions only. A 12-person meeting costs 12 person-hours; a PM who treats attendee time as budget earns enormous goodwill. This is also a classic 'how do you run meetings' interview question."
  },
  {
    topic: "Vendors",
    question: "Your vendor's deliverable arrives late and below quality for the second time. The contract has penalty clauses. Do you invoke them?",
    options: [
      "Yes, immediately — the contract exists to be enforced",
      "No — penalties poison relationships; absorb the delay",
      "First have a structured conversation on root cause and a recovery plan; keep penalties visible as leverage rather than spending them at the first slip",
      "Switch vendors as a show of strength"
    ],
    answer: 2,
    explanation: "Penalties are leverage, and leverage spent is leverage gone. Invoke them and the vendor moves to defensive, minimum-compliance behavior — you still need them to deliver the rest of the project. The practitioner move: formal but constructive — document the misses, require a recovery plan with named owners, note that you're reserving contractual rights. Escalate to enforcement if the pattern continues. (And log it: if this ends in dispute, your contemporaneous records are what count.)"
  },
  {
    topic: "Team",
    question: "Two senior engineers on your project are in an escalating technical disagreement that's now delaying a decision and splitting the team into camps. You don't have the expertise to judge who's right. What do you do?",
    options: [
      "Side with the more senior engineer to end it quickly",
      "Timebox the decision: define criteria with them, get a neutral technical authority if needed, and make clear a decision WILL be made by date X",
      "Let them work it out — technical people resolve technical disputes best",
      "Escalate to their functional managers to handle"
    ],
    answer: 1,
    explanation: "You don't need to judge the answer; you need to own the DECISION PROCESS. Force clarity on criteria (cost, risk, time-to-deliver, reversibility), timebox it, and bring a neutral tech authority (architect, principal engineer) if needed. 'Let them work it out' with no deadline is how a 2-day disagreement becomes a 3-week stalemate. As an ex-engineer, resist the urge to referee on technical merits — the moment you pick sides on tech, you own the outcome AND lose the loser."
  },
  {
    topic: "Kickoff",
    question: "You inherit a project that's already running but was never properly kicked off — no shared understanding of scope, roles, or success criteria. The team says a kickoff now would be 'weird'. Do you run one?",
    options: [
      "No — it would signal that the project has been mismanaged",
      "Yes — call it a 'realignment' or 'replan checkpoint'; the alignment matters, the name doesn't",
      "No — fix misalignment quietly through one-on-ones",
      "Only if the sponsor requests it"
    ],
    answer: 1,
    explanation: "Projects don't fail from awkwardness; they fail from misalignment. Call it a reset, replan, health-check — whatever lets everyone save face. Get scope, roles (RACI), success criteria, and the risk picture explicitly on the table. One-on-ones alone can't do it: alignment is a SHARED state; ten people privately aligned with you can still be misaligned with each other."
  },
  {
    topic: "Dependencies",
    question: "Your milestone depends on another team's API, due in 4 weeks. Their PM says 'on track'. What does a strong PM do beyond accepting the assurance?",
    options: [
      "Accept it — trust between PMs matters",
      "Verify: ask what 'on track' means concretely (what's built, what's left, what could slip), agree an early-warning trigger, and prepare a fallback",
      "Escalate now to lock in the commitment formally",
      "Build your own version of the API in parallel as insurance"
    ],
    answer: 1,
    explanation: "'On track' is a feeling; evidence is a status. Ask for observables: what's demo-able today, what remains, what are the top risks, and — crucially — agree the tripwire ('if X isn't done by the 15th, we talk fallback'). Escalating a dependency that's shown no distress signal burns relationship for nothing; blind trust discovers the slip when it's too late to react. Trust, then verify, then pre-plan the fallback."
  },
  {
    topic: "Go-live",
    question: "It's the night before go-live. Testing found one medium-severity defect in an edge-case flow; everything else is green. The business is pushing hard to launch. Your role in the go/no-go is to:",
    options: [
      "Make the call yourself — that's what PMs are for",
      "Delay launch — never go live with known defects",
      "Present the risk, impact, workaround, and rollback options clearly so the accountable business owner can make an informed call",
      "Launch and hotfix quietly if anyone notices"
    ],
    answer: 2,
    explanation: "Go/no-go on business risk is the business owner's call — the PM's job is to make it an INFORMED call: who hits the defect, how often, what's the workaround, how fast can we fix or roll back. 'Never launch with defects' is engineer-brain absolutism; every real system launches with known issues. What a PM never does is let the decision happen by default or hide the defect — informed acceptance, documented, with a named owner."
  },
  {
    topic: "Replanning",
    question: "A key assumption breaks (a third-party integration is 6 weeks late) and your plan is no longer achievable. The sponsor hates bad news. You:",
    options: [
      "Drive the team to absorb it with overtime before saying anything",
      "Present the new reality quickly with 2–3 costed options (delay, descope, add resources) and a recommendation",
      "Wait for the vendor's revised date before communicating anything",
      "Update the plan and mention it in the next monthly report"
    ],
    answer: 1,
    explanation: "Bad news doesn't improve with age. The move that keeps sponsor trust: come early, with options, each costed (time/money/scope/risk), plus YOUR recommendation. Options convert the sponsor from recipient-of-failure to decision-maker — a psychologically completely different meeting. Secret overtime is the worst path: it usually fails anyway, and then you deliver the bad news late AND with a burned-out team."
  },
  {
    topic: "Requirements",
    question: "Business stakeholders keep giving you solutions ('add a button that exports to Excel') instead of problems. Why should a PM push back to the underlying need?",
    options: [
      "To assert control of the requirements process",
      "Because stated solutions often under-solve or over-solve the real problem; the need ('finance re-keys this data monthly') opens better and often cheaper options",
      "Because Excel exports are technically problematic",
      "You shouldn't — the customer knows what they want"
    ],
    answer: 1,
    explanation: "'Add an export button' might really mean 'finance wastes a day re-keying data' — which a scheduled report or an integration might solve better and cheaper. Asking 'what will you do with it?' (five whys, lightly applied) is the requirements skill interviewers probe with questions like 'tell me about a time the requirement wasn't the real need.' You take the solution as INPUT, not as the requirement."
  },
  {
    topic: "Risk response",
    question: "You identify a high-impact risk: your only DBA might be poached (hot job market). Which is a MITIGATION rather than acceptance, transfer, or avoidance?",
    options: [
      "Buy key-person insurance for the project",
      "Pair the DBA with another engineer for knowledge transfer and document critical runbooks now",
      "Decide the risk is HR's problem, not the project's",
      "Redesign the system to need no database"
    ],
    answer: 1,
    explanation: "Mitigation reduces probability or impact: cross-training and runbooks slash the IMPACT if the DBA leaves (and cost little if they stay). Insurance = transfer; 'HR's problem' = a disguised (and lazy) acceptance; removing the database = avoidance taken to absurdity. Practical instinct to build: for every key-person risk on your register, the answer is almost always some flavor of 'spread the knowledge before you need to.'"
  },
  {
    topic: "Reporting up",
    question: "Your sponsor asks 'so, are we going to make the date?' The honest answer is 'probably, 70–80%'. How do you answer?",
    options: [
      "'Yes' — sponsors want confidence, and it's more likely than not",
      "'I can't promise anything' — never commit under uncertainty",
      "Give the calibrated answer: 'Likely — I'd say 75%. The two things that could break it are X and Y; here's what I'm doing about each.'",
      "Redirect: 'The team is working very hard.'"
    ],
    answer: 2,
    explanation: "Calibrated confidence + named threats + active responses. 'Yes' converts a 75% chance into a 100% commitment you'll be held to; 'no promises' reads as either evasion or lack of control. The formula 'likely, and here's what could break it, and here's what I'm doing' tells the sponsor you understand your own project — which is what the question was really testing."
  }
];
