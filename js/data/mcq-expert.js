/* Expert MCQ — ambiguous situations with several defensible answers.
 * The skill being trained: picking the option a seasoned PM picks, and knowing why.
 * Format: { topic, question, options[4], answer (index), explanation }
 */

var MCQ_EXPERT = [
  {
    topic: "Politics",
    question: "You discover your sponsor has been presenting your project's progress to the CEO as far rosier than your reports state. Confronting them could damage the relationship; staying silent makes you complicit when reality lands. What do you do?",
    options: [
      "Correct the record yourself — send your accurate report to the CEO's office",
      "Privately give the sponsor the accurate picture in writing, and offer to help craft an honest narrative with a recovery story",
      "Say nothing — managing upward messaging is the sponsor's prerogative",
      "Quietly tell your PMO lead so it's on record that you knew"
    ],
    answer: 1,
    explanation: "Going around your sponsor to the CEO is a nuclear option that ends the relationship and usually your role on the project. Silence sets you up as the fall guy when the gap surfaces — and it will. The expert move: make it impossible for the sponsor to claim they didn't know (accurate picture, in writing), while offering a face-saving path — 'here's how we tell the true story with a credible recovery plan.' Most sponsors take the exit you build them. If they keep misrepresenting after that, THEN you have an ethics escalation, with a paper trail."
  },
  {
    topic: "Recovery",
    question: "You're parachuted into a red project: 4 months late, team demoralized, client threatening penalties, three workstreams all struggling. Your first two weeks should focus on:",
    options: [
      "Rebaselining immediately so there's a credible new plan to rally around",
      "Quick wins — ship something visible to rebuild client confidence",
      "Diagnosis and stabilization: stop the bleeding on the worst workstream, listen to the team and the client, and find out what's actually true before promising anything",
      "Replacing the weakest leads, since the team clearly isn't performing"
    ],
    answer: 2,
    explanation: "The classic rescue-PM error is promising a new plan before knowing what's true — the red project's LAST plan was also built on bad information. Weeks 1–2: listen (team knows exactly what's wrong, and nobody asked), verify status with evidence not decks, stop active bleeding, and conspicuously make no promises you can't keep. The credibility of your eventual rebaseline rests entirely on this diagnostic phase. Quick wins and personnel changes may come — but as OUTPUTS of diagnosis, not substitutes for it."
  },
  {
    topic: "Kill decision",
    question: "Six months in, market changes mean your project's business case no longer holds — finishing it would deliver something nobody needs. The team doesn't know; the sponsor is emotionally invested. As PM you:",
    options: [
      "Deliver what was committed — the business case is the sponsor's problem",
      "Bring the analysis to the sponsor and recommend a formal review: recommend stopping or pivoting, even though it's your own project",
      "Quietly slow-walk the project so less money is wasted while politics resolve themselves",
      "Descope aggressively so at least the spend is smaller"
    ],
    answer: 1,
    explanation: "Recommending your own project be killed is one of the strongest signals of PM maturity — you serve the investment, not the project's continuation. Sunk cost ('we've spent 6 months!') is the emotional trap; the only question is whether the REMAINING spend beats alternatives. Do it as a recommendation through governance (the sponsor and steering committee own the call), with the analysis on paper. Interviewers specifically probe for this: 'tell me about a time you recommended stopping something.'"
  },
  {
    topic: "Sponsor conflict",
    question: "Your sponsor keeps bypassing you — assigning work directly to your team members, changing priorities in hallway conversations. The team is whiplashed. You've hinted at the problem; nothing changed. Next move?",
    options: [
      "Instruct the team to refuse direct assignments and route everything through you",
      "A direct, private conversation with the sponsor: the concrete cost of the bypassing (missed dates, churn), and propose a working agreement — e.g. a weekly priority session where they redirect anything",
      "Accept it — sponsors outrank PMs, and flexibility is part of the job",
      "Escalate to the sponsor's boss about the interference"
    ],
    answer: 1,
    explanation: "Hints don't change behavior; contracts do. Come with evidence ('the Tuesday redirect cost us the sprint goal — here's the thread'), no blame, and a proposed MECHANISM that gives the sponsor a legitimate channel for their urgency — a standing priority session usually works because it preserves their control while protecting the team's focus. Telling the team to stonewall the sponsor puts juniors in political crossfire; going to the sponsor's boss over a working-style issue you haven't directly raised is an escalation you can't walk back."
  },
  {
    topic: "Ethics",
    question: "Near contract signature, your account director asks you to present a delivery timeline you're confident is 30% too optimistic — 'we'll manage expectations after we win it.' You:",
    options: [
      "Present it — sales optimism is normal, and delivery will renegotiate later",
      "Refuse and tell the client the real timeline directly",
      "Push back internally with your evidence-based estimate; offer honest alternatives (phased delivery, MVP-first); if overruled, ensure your dissent and estimate are on record with your management",
      "Present it, but keep private notes proving you disagreed"
    ],
    answer: 2,
    explanation: "Knowingly presenting a false timeline is a professional integrity line (PMI Code of Ethics, but also just: your name is on it, and delivery will be your problem). The expert path isn't heroic defiance to the client — it's fighting the battle INTERNALLY first, and constructively: phased options let sales win the deal honestly. If overruled, formal written dissent through your management protects you and often forces the issue to be taken seriously. Private notes protect no one; visible dissent does."
  },
  {
    topic: "Program trade-offs",
    question: "You run one of four projects in a program. The program director asks you to give up your two best engineers for a sister project in crisis — likely delaying your own delivery by a month. Your date has a contractual penalty. You:",
    options: [
      "Refuse — your first accountability is your own project's commitment",
      "Agree — program needs outrank project needs",
      "Surface the trade-off explicitly: quantify your delay and the penalty exposure, and ask the program director to make (and own, in writing) the portfolio call",
      "Offer your two weakest engineers instead"
    ],
    answer: 2,
    explanation: "This decision is genuinely above your pay grade — that's the insight. The program director may be right that the sister project matters more, but they can only make that call well if YOUR cost is visible: a month's delay, penalty exposure, client impact. Get the decision made at portfolio level and documented, then commit fully to whatever's decided. Flat refusal makes you a silo; silent agreement means the penalty lands on you with no record you flagged it; sandbagging with weak engineers is the political move that destroys trust when discovered."
  },
  {
    topic: "Estimates under pressure",
    question: "An executive announces a launch date at a town hall — one your analysis says is unachievable. It's now public. The exec is influential; the date is 8 weeks short. You:",
    options: [
      "Treat the public date as fixed and drive the team toward it — sometimes stretch goals create focus",
      "Immediately raise achievability with the exec and sponsor privately, with your analysis and options: descope to hit the date, phase it, or move it — before plans harden around fantasy",
      "Say nothing yet; find efficiencies for a month and reassess",
      "Announce to your team that the date is aspirational and the real plan differs"
    ],
    answer: 1,
    explanation: "Every week you wait, the public date accretes commitments — marketing, contracts, other teams' plans — and the cost of correcting it grows. Go early, privately, with options rather than just a problem: 'we can hit the date with THIS scope, or full scope by THAT date; pick.' Framing it as a scope/date trade preserves the exec's face — the date can survive if scope flexes. Telling your team the real plan differs from the public one creates a two-truths project, which always ends badly."
  },
  {
    topic: "Team dynamics",
    question: "Your strongest engineer is also toxic: dismissive in reviews, interrupts in meetings, two juniors have quietly asked to move teams. Delivery depends heavily on this person. You:",
    options: [
      "Protect delivery — manage around the behavior until after the critical milestone",
      "Address the behavior directly and promptly with specific examples, expectations, and consequences, coordinating with their line manager — treating the attrition risk as bigger than the individual's output",
      "Move the juniors to other work streams to reduce contact",
      "Escalate straight to HR for formal action"
    ],
    answer: 1,
    explanation: "Run the actual math: one strong engineer minus two departing juniors, a chilled team, and the reviewers others avoid = net negative, even before the cultural signal 'talent excuses behavior.' 'After the milestone' is the trap — there is always a next milestone. The conversation is direct, specific (dated examples, not vibes), and coordinated with the line manager who owns performance formally. Jumping straight to HR skips the step most likely to actually work; reorganizing juniors around a bully tells everyone who runs your team."
  },
  {
    topic: "Client relationship",
    question: "Your client's project lead is difficult — slow approvals, contradictory feedback, blames your team publicly for delays their side caused. Your delivery is genuinely suffering. The expert play is:",
    options: [
      "Document everything and formally attribute delays to the client in the next steering committee",
      "Build the record quietly, but first invest in the relationship: understand their pressures, make approvals easy, give them wins to report upward — and route around them only if that fails",
      "Ask your sponsor to request a different counterpart",
      "Absorb it — client conflict is always worse than delay"
    ],
    answer: 1,
    explanation: "Difficult counterparts are usually squeezed counterparts — understaffed, under pressure, judged on things you can't see. Making them successful ('here's a one-pager you can forward upward') converts an adversary surprisingly often, and costs little. Meanwhile, keep clean records of requests and wait times — factually, not as a dossier. Public attribution at steering makes them a permanent enemy who still controls your approvals; asking to replace them is a card you play once, late, with evidence. Escalation works best when you can show you tried everything else."
  },
  {
    topic: "Benefits realization",
    question: "Your system launched successfully — on time, on budget, stable. Three months later, adoption is 20% of target and the business benefits aren't materializing. The delivery was 'done'. Whose problem is this, and what would a great PM have done differently?",
    options: [
      "The business's problem — the project delivered what was specified",
      "A great PM treats adoption as part of the project: change management, champions, training, and adoption metrics planned from the start — because the project exists to deliver BENEFITS, not software",
      "The product manager's problem — PMs deliver, PdMs drive outcomes",
      "Marketing's problem — the launch communication clearly failed"
    ],
    answer: 1,
    explanation: "'On time, on budget, unused' is a failed project wearing a green dashboard. The org spent the money to change an outcome, not to own software. Great PMs build adoption INTO the plan: change impact assessment, champions in each affected team, training as a workstream with the same status as development, adoption metrics in the success criteria. Formally, benefits realization may belong to the business owner post-handover — but 'the project delivered what was specified' is the answer that ends PM careers at the senior level. Interviewers use exactly this scenario to separate delivery managers from project leaders."
  },
  {
    topic: "Governance",
    question: "Your steering committee has become a rubber stamp: 45 minutes of status theatre, no real decisions, key members sending delegates. Risks that need executive action are drifting. You:",
    options: [
      "Keep it running — governance rituals have symbolic value regardless",
      "Redesign it around decisions: shrink the deck to exceptions, put a named decision or ask on every agenda, pre-brief key members 1:1 so the meeting confirms rather than discovers, and tell the sponsor which risks are drifting because of absent members",
      "Cancel it and handle everything through your sponsor bilaterally",
      "Add more detail to the deck so members grasp the seriousness"
    ],
    answer: 1,
    explanation: "Steering committees rot when nothing is ever asked of them — busy executives correctly conclude a status-theatre meeting deserves a delegate. The fix is to make attendance consequential: every session has a decision with their name on it, pre-briefed 1:1 (executives hate deciding cold in front of peers — the meeting should CONFIRM decisions, not spring them). More slides deepen the problem. Bilateral-only governance works until you need a decision your sponsor can't make alone — which is precisely what the committee was for."
  },
  {
    topic: "Ambiguity",
    question: "You've just joined a company and been handed a 'project' that is really a vague executive wish: 'make our reporting better.' No sponsor assigned, no budget, three departments with conflicting ideas. Your first deliverable should be:",
    options: [
      "A project plan with phases and dates, to show early competence",
      "A short problem/opportunity brief: what 'better' means to whom, options with rough sizes, and a recommendation — forcing the sponsorship and scope decision BEFORE any planning",
      "A working prototype of an improved dashboard to make it concrete",
      "A request to decline the project until it's properly defined"
    ],
    answer: 1,
    explanation: "Planning the unplannable is the junior mistake: a Gantt chart for an undefined wish is fiction with milestones. The senior move is to sell the DEFINITION as the first deliverable — interview the three departments, frame what 'better' could mean (faster? self-service? trustworthy numbers?), attach rough costs, and force the org to pick a direction and a sponsor. That brief usually takes two weeks and saves six months. Declining outright wastes the opportunity: turning fog into a decision IS senior PM work, and doing it well is exactly how new joiners build reputation."
  }
];
