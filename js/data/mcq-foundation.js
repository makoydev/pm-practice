/* Foundation MCQ — core concepts applied practically.
 * Format: { topic, question, options[4], answer (index), explanation }
 */

var MCQ_FOUNDATION = [
  {
    topic: "Scope",
    question: "A developer on your team adds an extra 'nice to have' export feature the client never asked for, saying it only took half a day. What is this called and how should you react?",
    options: [
      "Scope creep — raise a change request retroactively",
      "Gold plating — discourage it, even when it seems harmless",
      "Progressive elaboration — a normal part of refining scope",
      "Value engineering — thank them and add it to the release notes"
    ],
    answer: 1,
    explanation: "This is gold plating: the TEAM adding unrequested scope. Scope creep is the CUSTOMER's uncontrolled additions. It matters because unrequested features add testing, support, and defect surface without agreed value — and they train the client to expect free work. As an engineer-turned-PM this is one of the biggest mindset shifts: extra polish is not free, and 'more' is not automatically 'better'."
  },
  {
    topic: "Initiation",
    question: "Your sponsor asks you to 'just get started' on a project, but no project charter exists. Why does the charter actually matter in practice (not just for the exam)?",
    options: [
      "It contains the detailed schedule the team will follow",
      "It is a legal contract between vendor and client",
      "It gives the PM authority to use resources and records why the project exists",
      "It lists every requirement so scope disputes can't happen"
    ],
    answer: 2,
    explanation: "The charter's practical job is authority and alignment: it names you as PM, authorizes you to spend resources, and captures the business case. Six months in, when priorities are questioned, the charter is what you point to. Without it, you're negotiating for people and budget from a position of zero formal authority. It is deliberately high-level — detailed schedules and requirements come later."
  },
  {
    topic: "Schedule",
    question: "Task A (3 days) and Task B (5 days) can run in parallel; both must finish before Task C (2 days) starts. What is the critical path duration, and how much float does Task A have?",
    options: [
      "10 days; Task A has 0 days float",
      "7 days; Task A has 2 days float",
      "8 days; Task A has 3 days float",
      "5 days; Task A has 3 days float"
    ],
    answer: 1,
    explanation: "C starts only when the LATER of A and B finishes, so the critical path runs through B: 5 + 2 = 7 days. Task A can slip 2 days (5 − 3) before it delays anything — that's its float. Practical takeaway: you watch B like a hawk and let A breathe. Chasing every task equally is how new PMs burn out; chasing the critical path is how experienced PMs stay calm."
  },
  {
    topic: "Risk",
    question: "What is the practical difference between a risk and an issue?",
    options: [
      "Risks are technical, issues are people-related",
      "A risk is uncertain and in the future; an issue has already happened",
      "Risks are managed by the PM, issues by the sponsor",
      "There is no real difference; the terms are interchangeable"
    ],
    answer: 1,
    explanation: "A risk is something that MIGHT happen (you plan responses, track probability and impact). An issue is happening NOW (you need an owner, an action, and a date). In practice, weak PMs let risks silently become issues without ever having planned a response. Strong PMs review the risk register in every status cycle and ask: 'what changed, what's about to bite us?'"
  },
  {
    topic: "Stakeholders",
    question: "You map stakeholders on a power/interest grid. A senior director has high power but low interest in your project. What's the standard engagement approach?",
    options: [
      "Manage closely — weekly one-on-ones",
      "Keep satisfied — don't spam them, but never let them be surprised",
      "Keep informed — add them to every status email",
      "Monitor only — they don't care, so ignore them"
    ],
    answer: 1,
    explanation: "High power / low interest = keep satisfied. They won't read your weekly deck, but if something touches their world, they can kill or rescue your project in one meeting. The practical skill: give them rare, short, high-signal updates and NEVER let them hear bad news about your project from someone else first. Surprising a powerful stakeholder is one of the classic PM career-limiting moves."
  },
  {
    topic: "Roles",
    question: "In a RACI matrix, what is the rule about the 'A' (Accountable)?",
    options: [
      "Every task should have exactly one Accountable person",
      "The Accountable person must also be Responsible",
      "Accountable and Consulted can be merged for small tasks",
      "The PM is always Accountable for every task"
    ],
    answer: 0,
    explanation: "Exactly one A per task/deliverable. Multiple accountable people means nobody is accountable — when it slips, everyone points sideways. Responsible (does the work) can be several people; Accountable (owns the outcome, one neck to grab) must be one. In real projects, RACI arguments are usually symptoms of an underlying turf issue — resolving the RACI forces the real conversation."
  },
  {
    topic: "Baselines",
    question: "Your project is 'baselined'. What does that mean day to day?",
    options: [
      "The plan can no longer be changed for any reason",
      "Scope, schedule, and cost are frozen reference points; changes now go through change control",
      "The team has committed to work overtime to hit the dates",
      "The sponsor has signed off the budget only"
    ],
    answer: 1,
    explanation: "A baseline is the approved reference you measure drift against. It doesn't forbid change — it forbids INVISIBLE change. After baselining, 'can you also add X?' gets a consistent answer: 'happy to — let's assess impact and run it through change control.' That sentence, delivered calmly and consistently, is half the job of scope management."
  },
  {
    topic: "Change control",
    question: "A client emails asking for a small change. As PM, your FIRST step is to:",
    options: [
      "Say yes to maintain the relationship, then tell the team",
      "Say no — the scope is baselined",
      "Assess the impact on scope, schedule, cost, and risk before answering",
      "Forward it to the sponsor to decide"
    ],
    answer: 2,
    explanation: "Neither reflex-yes nor reflex-no: the PM's move is 'let me assess the impact and come back to you.' Small changes are where projects die — each one looks free, and ten of them cost you the release. Impact assessment also protects the relationship: you're not refusing, you're making the cost of the decision visible so the CLIENT can decide with open eyes."
  },
  {
    topic: "WBS",
    question: "What is the practical purpose of a Work Breakdown Structure?",
    options: [
      "To assign blame when deliverables are late",
      "To decompose all project scope into manageable pieces so nothing is missed and everything can be estimated",
      "To show the sequence and dependencies of tasks",
      "To document the org chart of the project team"
    ],
    answer: 1,
    explanation: "The WBS answers 'what is ALL the work?' — 100% of scope, decomposed until pieces are estimable and assignable. It deliberately has no sequencing (that's the schedule/network diagram). The practical payoff: the act of building it with the team surfaces forgotten work (migrations, training, documentation, UAT support) BEFORE you commit to dates, not after."
  },
  {
    topic: "Estimation",
    question: "Your team gives you a task estimate of 'optimistic 4 days, most likely 6, pessimistic 14'. Using PERT (three-point, beta), what's the expected duration?",
    options: [
      "6 days",
      "7 days",
      "8 days",
      "9.3 days"
    ],
    answer: 1,
    explanation: "PERT = (O + 4M + P) / 6 = (4 + 24 + 14) / 6 = 42/6 = 7 days. The deeper lesson: the pessimistic tail pulls the estimate above 'most likely'. Engineers habitually report the most-likely (or optimistic!) number; PMs plan around expected values plus contingency. Asking for three points instead of one also surfaces hidden uncertainty — a 4/6/14 spread tells you this task is poorly understood."
  },
  {
    topic: "Communication",
    question: "Roughly how much of a project manager's time is typically spent communicating, and what does that imply?",
    options: [
      "About 20% — most time goes to planning and tracking",
      "About 50% — split evenly with administrative work",
      "About 90% — communication effectively IS the job",
      "It varies too much to say anything useful"
    ],
    answer: 2,
    explanation: "The classic figure is ~90%. Status, expectations, escalations, negotiations, alignment, listening. For someone moving from engineering, this is the single biggest change in the shape of your day: your output stops being artifacts you build and becomes decisions, clarity, and momentum in OTHER people's work. If a day full of conversations feels like 'I got nothing done', that's the engineer brain talking — recalibrate what 'done' means."
  },
  {
    topic: "Quality",
    question: "What's the difference between quality assurance (QA) and quality control (QC) in PM terms?",
    options: [
      "QA is testing the product; QC is auditing the process",
      "QA is about processes to prevent defects; QC is inspecting deliverables to find them",
      "QA happens at project end; QC happens during planning",
      "They are the same activity performed by different departments"
    ],
    answer: 1,
    explanation: "QA = are we following the right PROCESS so defects don't occur (code review standards, definition of done, checklists). QC = inspecting the PRODUCT to catch defects that did occur (testing, reviews of deliverables). PMs lean on QA because prevention is cheaper than inspection — the cost of a defect grows brutally the later it's found."
  },
  {
    topic: "Agile vs predictive",
    question: "When is a predictive (waterfall) approach genuinely a better fit than agile?",
    options: [
      "Never — agile is the modern standard for all projects",
      "When requirements are stable, well-understood, and the cost of change is high (e.g. construction, regulatory)",
      "When the team is junior and needs more structure",
      "When the client refuses to attend daily standups"
    ],
    answer: 1,
    explanation: "Predictive fits when uncertainty is LOW and change is expensive: fixed regulatory deliverables, physical builds, hard integration deadlines. Agile fits when requirements will evolve and early feedback is valuable. A mature PM picks the approach per project (often hybrid: predictive milestones, agile delivery inside them) rather than being an ideologue for either. Interviewers love hearing that nuance."
  },
  {
    topic: "Closing",
    question: "The product has shipped and the client is happy. Which closing activity has the most long-term value and is most often skipped?",
    options: [
      "Archiving project documents to the shared drive",
      "The celebration lunch to thank the team",
      "Lessons learned / retrospective, captured while memories are fresh and fed into the next project",
      "Formal sign-off of the final invoice"
    ],
    answer: 2,
    explanation: "Lessons learned is the highest-leverage, most-skipped activity. Everyone's already been pulled to the next project. The trick seasoned PMs use: capture lessons CONTINUOUSLY (a running log, retros at each milestone), so closing is a summary, not an archaeology dig. Also: formal acceptance/sign-off matters — a project that's '99% done' forever is a project that was never explicitly accepted."
  },
  {
    topic: "Resources",
    question: "A functional manager pulls your best developer for 'urgent department work' in a matrix organization. This tension is:",
    options: [
      "A failure of the developer to push back",
      "Built into matrix structures — the PM must negotiate and escalate through agreed channels",
      "Grounds for a formal HR complaint",
      "Best solved by hiding your key resources from functional managers"
    ],
    answer: 1,
    explanation: "In a matrix org, people report to BOTH a functional manager and project(s) — competing claims on their time are a feature of the structure, not an anomaly. The PM's tools are negotiation (trade timing, offer alternatives), transparency (show the impact on committed dates), and, if needed, escalation to the sponsor with a clear ask. Getting angry at the functional manager burns a relationship you'll need for the next five projects."
  }
];
