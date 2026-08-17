/* Scenario Mode — situational judgment: what does a PM do FIRST?
 * Written to contrast engineer instincts with PM instincts.
 * Format: { topic, question, options[4], answer (index), explanation }
 */

var SCENARIOS = [
  {
    topic: "First action",
    question: "Monday 9am. Production incident on a system your project touches. The client's ops team is in a war room, your tech lead is already debugging, and your sponsor is calling you. What do you do FIRST?",
    options: [
      "Join the debugging — you have the engineering background to help find root cause",
      "Take the sponsor's call: establish what's known, own the communication loop, and shield the technical team so they can work",
      "Write an incident timeline document for the post-mortem",
      "Ask the tech lead for an ETA to pass along"
    ],
    answer: 1,
    explanation: "Engineer instinct: get in the debugger. PM instinct: the technical response already has an owner (your tech lead) — what's UNOWNED is communication, and unmanaged stakeholders will start pulling engineers into update calls, making the outage longer. You take the comms channel: regular cadence ('update every 30 min even if no news'), one voice, and a firewall between the fixers and the anxious. Demanding an ETA mid-diagnosis is the classic move that makes engineers invent a number you'll later be held to."
  },
  {
    topic: "First action",
    question: "A team member privately tells you they think the architecture chosen by the tech lead won't scale and the project is 'heading for a wall'. They seem credible. FIRST move?",
    options: [
      "Review the architecture yourself over the weekend — you can judge it",
      "Raise it with the tech lead: 'a concern was raised about scaling — walk me through how the design handles X' — without naming the reporter, and listen for the quality of the answer",
      "Commission an external architecture review to settle it objectively",
      "Add it to the risk register and monitor"
    ],
    answer: 1,
    explanation: "You need signal, cheaply, without detonating team trust. Going to the tech lead with a curious (not accusatory) technical question does three things: tests whether there's a considered answer, keeps the tech lead as the owner, and protects the reporter. Reviewing it yourself makes you the arbiter of a domain you no longer own day-to-day — and the habit doesn't scale. External review as a FIRST move signals distrust and costs weeks. Register-and-monitor is what you do AFTER the conversation, if the answer was shaky."
  },
  {
    topic: "First action",
    question: "Your project's business analyst resigns with 4 weeks' notice. They hold enormous undocumented context on requirements and client relationships. FIRST priority?",
    options: [
      "Start recruiting a replacement immediately — hiring takes longest",
      "Triage the knowledge: list what only they know, rank by damage-if-lost, and schedule structured handover sessions on the top items while recruitment runs in parallel",
      "Counter-offer to keep them",
      "Ask them to write everything down in their remaining time"
    ],
    answer: 1,
    explanation: "Four weeks of a leaver's time is a fixed, expiring budget — spend it on the highest-value extraction. 'Write everything down' produces 80 pages nobody reads; structured sessions ON THE RANKED LIST (walkthroughs with the person inheriting each area, recorded) transfer working knowledge. Recruiting runs in parallel but isn't FIRST because a new hire months away doesn't stop the knowledge walking out the door. Counter-offers are the line manager's call, statistically don't stick, and you'd still need the handover."
  },
  {
    topic: "First action",
    question: "You're 3 days from a major demo to the client's executives. The team says the demo build has a 50/50 chance of embarrassing failures. FIRST move?",
    options: [
      "Push the team to stabilize — 3 days is enough if everyone focuses",
      "Cut demo scope to the paths that reliably work, script it tightly, and rehearse — a narrow demo that works beats a broad one that crashes",
      "Postpone the demo — never risk executive impressions",
      "Prepare a backup video recording as the primary plan"
    ],
    answer: 1,
    explanation: "Executives remember exactly two things from a demo: it worked, or it didn't. Nobody remembers coverage. So control the blast radius: demo only the solid paths, script the exact clicks, rehearse twice, and have the video as fallback — in that order. 'Push to stabilize' is the gambler's option: 3 days of rushed fixes often DESTABILIZES the happy paths too. Postponing an executive demo costs real credibility and is rarely necessary once you shrink scope. Managing what is shown is not dishonesty; promising it all works when it doesn't would be."
  },
  {
    topic: "First action",
    question: "Two weeks into a new PM role, you realize the project status you inherited is fiction: 'complete' items are half-done, and the real completion is maybe 60% of reported. FIRST move?",
    options: [
      "Report the true status upward immediately — transparency above all",
      "Quietly drive the team hard to close the gap before anyone notices",
      "Verify quickly but properly (evidence-based, with the team), then present corrected status WITH an initial recovery view — framed as a baseline reset from the handover, not an accusation",
      "Find out who falsified the reports and address that first"
    ],
    answer: 2,
    explanation: "Speed matters — every week you report inherited fiction, it becomes YOUR fiction. But raw panic upward ('everything is wrong!') with no verified numbers and no plan spends your credibility on day 14. Take days (not weeks) to verify with evidence, then go up with 'here's the corrected baseline and here's my initial recovery thinking.' Frame it as diagnosis at handover — blaming your predecessor reads as excuse-making even when justified. The witch hunt can wait; the burning question is what's TRUE, not who lied."
  },
  {
    topic: "First action",
    question: "Your client asks you at a social dinner, casually: 'Between us — is this project actually going to hit the date?' You believe it's at real risk but haven't told the client formally yet. You:",
    options: [
      "Tell them the truth informally — honesty builds the relationship",
      "Deflect warmly but commit to substance: 'There are risks I'm working through — let me give you a proper answer with the facts this week' — then actually deliver that formal update fast",
      "Reassure them — dinner isn't the venue for bad news",
      "Change the subject"
    ],
    answer: 1,
    explanation: "The trap has two jaws: informal bad news at dinner becomes 'the PM told me it's late' by tomorrow — unmanaged, no plan attached, your sponsor blindsided. But false reassurance is worse: when the risk lands, they'll remember you looked them in the eye and said 'fine.' The move is honest-but-channeled: signal that a real answer exists and OWE it to them formally, fast. Then deliver within days — the dinner question just told you your formal communication is running behind the client's anxiety, which is itself a finding."
  },
  {
    topic: "First action",
    question: "Budget review: finance flags that your project will exceed its approved budget in about 6 weeks at current burn. The overrun traces to scope the client added informally over months — never priced, never approved. FIRST move?",
    options: [
      "Stop all work on the informally added scope immediately",
      "Reconstruct the record: list the added scope with dates/requesters/effort, quantify the gap, then take it to your sponsor with options before any client conversation",
      "Take it straight to the client and request a change order for the total",
      "Absorb it by cutting internal costs — the informal approvals were your side's failure"
    ],
    answer: 1,
    explanation: "You have one shot at the client conversation, and it fails without a reconstructed record — 'we did extra stuff, pay us' loses; 'here are 14 dated requests, who asked, what each cost' can win. And sponsor FIRST, because they'll decide the commercial posture (recover the money? trade it for goodwill? split it?) and must never hear about a budget hole from finance's flag or the client's complaint. Halting work punishes the relationship before strategy is set. Note the meta-lesson: this scenario is why change control exists — the cheapest time to have this conversation was at request #1."
  },
  {
    topic: "First action",
    question: "A regulator announces new compliance requirements affecting your industry, effective in 9 months. Nobody has asked you to do anything. Your project delivers in 7 months and MIGHT be affected. FIRST move?",
    options: [
      "Wait for compliance or legal to issue guidance — it's their domain",
      "Do a quick impact scan yourself (what in your scope plausibly touches the new rules), then raise it to your sponsor and compliance with your initial read and a proposed next step",
      "Add 2 months of buffer to the plan for compliance work",
      "Ask the client whether they want the requirements included"
    ],
    answer: 1,
    explanation: "The instinct being tested: PMs who wait to be told versus PMs who look around corners. A structured first look costs you a day, and 'I saw this coming, here's my read, here's what I suggest' is the behavior that gets PMs promoted. Waiting for official guidance can consume months of your 2-month margin. Padding the plan for an unassessed risk is guessing dressed as prudence; asking the client before you understand the impact yourself exports your homework. Proactive scanning of the horizon — regulatory, market, organizational — is a defining senior PM habit."
  },
  {
    topic: "First action",
    question: "Sprint review: velocity has dropped 40% over three sprints. The team says nothing is wrong, just 'complicated tickets'. Your FIRST move?",
    options: [
      "Accept the explanation — trust the team's self-assessment",
      "Dig into the signal privately: look at what changed (attendance, cycle times, rework, interruptions, morale), and have 1:1s — a 40% drop over three sprints has a cause, and 'complicated tickets' is a description, not a diagnosis",
      "Set a velocity target for next sprint to restore focus",
      "Add two contractors to compensate for the lost capacity"
    ],
    answer: 1,
    explanation: "A sustained 40% drop always has a discoverable cause: hidden rework, a demoralizing event, an unspoken conflict, invisible support load, or — commonly — the team quietly absorbing work outside the board. Teams say 'nothing's wrong' in group settings; 1:1s and data (cycle time, interrupt rate, ticket churn) say otherwise. Velocity TARGETS corrupt the metric instantly (story points inflate to hit the number). Adding people to an undiagnosed slowdown often slows it further (Brooks's law). Diagnose, then treat."
  },
  {
    topic: "First action",
    question: "Your company wins a project you'll manage in a domain you know nothing about (say, logistics — you're from software). The client team are deep domain experts. Your first week's priority is:",
    options: [
      "Crash-study the domain nights and weekends until you can hold your own",
      "Get the delivery machinery running (plan, roles, cadence, risks) — and be openly curious about the domain: your job is the project, their job is the domain, and pretending expertise you lack destroys trust faster than admitting you're new",
      "Ask to be reassigned to a project matching your background",
      "Hire a domain consultant to sit beside you in meetings"
    ],
    answer: 1,
    explanation: "PMs manage projects, not domains — the skill IS portable, and this scenario tests whether you believe that. Domain experts don't expect you to out-expert them; they expect you to run a project that respects their expertise: crisp decisions, visible risks, reliable cadence. 'I'm new to logistics — walk me through why this step matters' builds MORE trust than bluffing, and your outsider questions will genuinely catch assumptions insiders no longer see. Study the domain, yes — but as background, not as your value proposition. For your own transition from engineering: this question is about you."
  }
];
