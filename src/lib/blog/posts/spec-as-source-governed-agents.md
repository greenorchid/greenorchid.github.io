---
title: 'Spec-as-source and the governance of agentic development'
date: '2027-01-02'
excerpt: 'What happened when I separated the design and implementation agents in my ALARA experiment, gave them different definitions of done, and used Git to retain the evidence of every handover.'
tags: ['AI', 'Agentic AI', 'Platform Engineering', 'SDLC', 'Governance', 'Software Engineering']
aiContributions: 'partial'
blueskyUri: 'at://did:plc:oo4sqwem2prw2yebqexllrx3/app.bsky.feed.post/3n657u2aaa32t'
---

# Spec-as-source and the governance of agentic development

For a recent proof of concept, I deliberately chose a less capable model to write some software for me. I used Google's Gemini Neon in Antigravity for the implementation of the [ALARA proof of concept](/blog/alara-bounded-delegation), rather than picking a frontier model and hoping it would get everything right first time. I wanted to experience the handovers between agents, including the rework. Gemini 3.5 Flash-Lite was the model I used later to run the dependency-update benchmark; that was a separate experiment.

I've been interested in the idea of spec-as-source development for a while, partly because of the implications for governance. If I can delegate implementation and have another agent verify that implementation against an agreed specification, perhaps we can make a bit more of our existing separation of duties within an agentic SDLC.

## Where this fits in the platform

In [Giving AI Agents the Keys? Not Just Yet.](/blog/governed-agents-in-the-sdlc), I proposed starting with Level 2 agentic engineering, where a human delegates a bounded engineering task and retains responsibility for accepting the result. The architecture puts task definition, context selection, isolated execution, controlled tool access and independent checks around the agent. Governance and observability apply throughout.

![The governed change flow from my earlier article: task definition, scoped delegation, checking a proposed change and human acceptance.](/images/blog/governed-agents-in-the-sdlc/agentic-change-flow.png)

The ALARA experiment was concerned with the execution part of this flow: what context and tools the dependency-update agent should see, whilst maintaining the same underlying authorisation policy. Here I'm interested in the engineering process used to build that reference implementation. The design agent specifies the behaviour and its boundaries; the implementation agent produces the code, and the design agent subsequently reviews it against those requirements.

It's a small example of the independent validation and machine-consumable requirements I argued for in my article on [the hidden bottlenecks of agentic engineering platforms](/blog/hidden-bottlenecks-agentic-engineering-platform). A platform will need to support the agents doing the assurance work as well as those writing the code.

## Giving the agents different jobs

I started with a conversation with ChatGPT (Ariadne, my Dot) to design the experiment. I asked it to commit the design to a new GitHub repository without writing any implementation code. The resulting [design baseline](https://github.com/greenorchid/alara-bounded-delegation-poc/tree/822135fc604c66cd7f53176fe54ea8953d088c9a){:target="_blank"} contained eight Markdown files and nothing else.

![GitHub at the original design commit 822135f, showing the eight Markdown files before implementation.](/images/blog/spec-as-source-governed-agents/01-frozen-design.jpg)

The important artefacts were the numbered requirements and acceptance criteria in <em>SPEC.md</em>, the architecture and trust boundaries in <em>ARD.md</em>, and <em>PLAN.md</em>, which mapped the work to verification activities. I also had instructions for each role, a handover template, and places to record feedback and results. I wanted each agent to have enough information in Git without relying on what I'd said to the other.

I then handed the repository and the pinned design revision to Neon in a fresh session. Before it wrote any code, the agent recorded its understanding of the task, the scope, its assumptions, and the environment in which it was working. I can still see that [readback commit](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/c606f56181e6924aadb7a95fe95064f0f856bce5){:target="_blank"} in the history today.

![The implementation agent's readback commit records the design SHA, branch and environment in HANDOFF.md.](/images/blog/spec-as-source-governed-agents/02-initial-readback.jpg)

The implementation agent was responsible for delivering working software and tests against the agreed design, and could raise a question about the specification if it needed a decision. The design agent had a different definition of done: it had to establish that the implementation actually satisfied the requirements, including by testing cases the implementer may have missed. Neither had authority to change the agreed acceptance criteria without my involvement.

I used the original designer as the reviewer, so it wasn't a blind review. It was, however, independent of the agent that wrote the code.

## Eleven passing tests

The initial implementation was quite encouraging. Neon had produced a functioning Python reference implementation, all 11 of its tests passed, and the simulated results reproduced. The design agent [reviewed that exact implementation revision](https://github.com/greenorchid/alara-bounded-delegation-poc/blob/b20059f4713c75023d896d917395a97c057ee2b1/REVIEW.md){:target="_blank"}, reran the tests and wrote some additional probes.

![The first independent review names the frozen design and reviewed implementation SHA, reports the successful reproduction, and requests rework.](/images/blog/spec-as-source-governed-agents/03-first-review.jpg)

One of those probes demonstrated a fairly serious problem. An agent could patch a candidate, validate it, patch it again, and then submit the earlier candidate with the old passing validation. It could also continue to mutate the candidate after successful submission. That undermined the very definition of a review-ready change in the ALARA experiment.

The reviewer raised this as finding F-R16-01, citing specific requirements and supplying commands to reproduce the problem. It asked for the implementation to reject stale candidates and terminate the run upon successful submission. Three other findings concerned malformed inputs, incomplete audit records and the treatment of unknown model costs.

Had I used green tests as the sole acceptance criterion, that defect would have escaped. If the definition of done for the agent is simply to get the pipeline green, there's a perverse incentive to remove a troublesome requirement or disable a failing test. I've discussed the dangers of these sorts of targets before in the context of Goodhart's Law. The reviewer has to be interested in the behaviour the test is meant to establish, and be able to question the tests themselves.

## Rework and the audit trail

The review was a commit of its own containing the findings, the probes and instructions for the implementation agent, with no change to the implementation or the governing specification. Neon worked from that commit, implemented the corrections, added regression tests and recorded the evidence in [its rework commit](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/bf968ade44a76d30da670d3a89f45353b6f1bb83){:target="_blank"}.

![The implementation commit changes the findings from OPEN to READY_FOR_REVIEW and identifies regression tests and observed results.](/images/blog/spec-as-source-governed-agents/04-implementation-rework.jpg)

I particularly liked the distinction between `READY_FOR_REVIEW` and `VERIFIED / CLOSED` in <em>FEEDBACK.md</em>. The implementer could claim it had addressed a finding and supply the evidence, but only the reviewer could close it after checking the new revision. The second review closed three of the four original findings, left one partially verified, and uncovered a submission-attempt accounting error.

It took four review rounds to get the original offline implementation to an independently verified state. By then we had seven closed findings, 20 passing tests and 13 additional reviewer probes. You can see the rework in the [branch history](https://github.com/greenorchid/alara-bounded-delegation-poc/commits/03e7d86530224a88948eff98e686fd72065ecbac/){:target="_blank"}:

![GitHub commit history for impl/alara-poc, showing the alternating implementation, review and rework commits through independent closure.](/images/blog/spec-as-source-governed-agents/05-commit-history.jpg)

For each finding I can follow the decision back to the original requirement, see the implementation change and inspect the evidence upon which the reviewer made its decision. This gives me a record of how the software evolved and why, rather than a collection of conversation transcripts I'd have to piece together later.

I preserved the [verified offline milestone](https://github.com/greenorchid/alara-bounded-delegation-poc/releases/tag/offline-verified-h3-h4){:target="_blank"} as an immutable GitHub release. Alongside the pinned source is a checksummed evidence archive containing the reproduced results and verification logs. The original specification and architecture documents remained byte-for-byte identical.

![The immutable offline release records the verified implementation, seven closed findings, 20 passing tests, 13 probes and archived evidence.](/images/blog/spec-as-source-governed-agents/06-offline-release.jpg)

## When the specification did need to change

Introducing the Gemini provider adapter made things a little more interesting. There were nine review rounds before the six initial adapter findings closed. I subsequently wanted handling for rate limits and transient HTTP 503 responses, which changed the intended behaviour and warranted a further five rounds of review.

The reviewer identified issues with those extensions, and the original design didn't fully describe the new operational behaviour. I authorised a separate [specification v1.1 release](https://github.com/greenorchid/alara-bounded-delegation-poc/releases/tag/spec-v1.1){:target="_blank"}. It specifies how the client paces requests, when it may continue following a 503, and what evidence a live run must retain. I kept the original baseline and results intact so nobody could apply new acceptance criteria retrospectively.

![The immutable v1.1 design release lists the prospective requirements and preserves the original milestone.](/images/blog/spec-as-source-governed-agents/08-spec-v11-release.jpg)

By [round 14](https://github.com/greenorchid/alara-bounded-delegation-poc/blob/9c7041ff0344a19cba6bc43d7e56f266e9b94847/REVIEW-GEMINI-14.md){:target="_blank"} all ten recorded adapter findings had closed for the offline reference scope. The tests numbered 35, but the useful evidence also included simulated failure responses, budget decisions and a separately generated mock evidence packet. The original live benchmark still corresponded to its own historical implementation; even its [results had an independent review](https://github.com/greenorchid/alara-bounded-delegation-poc/blob/b22404b5279a6675c1ed5e690b8b4fd4600922a9/REVIEW-LIVE-RESULTS-2.md){:target="_blank"} against the retained run records.

![The fourteenth provider-adapter review links to the exact implementation and design revisions, including the remaining findings and the evidence for their closure.](/images/blog/spec-as-source-governed-agents/07-feature-review.jpg)

If I overwrite the original specification every time I discover something new, I lose the basis upon which I accepted the earlier work.

## Bringing this into an engineering platform

Birgitta Böckeler's [discussion of spec-driven development](https://www.martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html){:target="_blank"} distinguishes keeping a specification as an enduring anchor from the more ambitious spec-as-source approach, where humans edit the specification rather than the implementation. My experiment took a step towards the latter: I used the specification as the source for delegation, whilst retaining and reworking the implementation in Git. I haven't tested regeneration of an entire codebase. GitHub's [guide to persisting specifications](https://github.github.io/spec-kit/how-to/persisting-specs.html){:target="_blank"} also discusses retaining completed design artefacts as a historical record when requirements evolve.

For a real SDLC, I'd want policy and distinct task identities to enforce those roles. A repository convention alone can't stop an agent editing a test or the specification, nor does a Git commit prove which model wrote it. Here the separation was procedural and I controlled the handovers. We didn't measure any improvement in delivery time or cost, or compare the effectiveness of the two models against alternatives.

I'd next like to experiment with a GitHub Actions workflow. An implementation push could trigger deterministic checks and an independent reviewer working from the exact code revision and approved design; a separately permissioned job could publish its findings. I'd classify pull requests according to risk, with policy determining the level of assurance, prioritisation and human involvement required. Routine, low-risk changes could follow a more automated review path, leaving specialist reviewers with time for the changes that warrant their attention. Amendments to the specification would still require an authorised decision, and a review of yesterday's SHA mustn't approve today's change.

The commit history turned out to be one of the most useful outputs of this experiment. If we're going to delegate more engineering decisions to agents, I'd like to retain that diligence and the ability to establish why their work was accepted. Assigning a model to design and verify the behaviour, and a different model to implement it, gives us a practical way to explore that separation of duties.

---

<em>The complete experiment, including the original design, review history, immutable releases and historical results, is available in [the public GitHub repository](https://github.com/greenorchid/alara-bounded-delegation-poc){:target="_blank"}. Screenshots show the actual repository and commits; the PoC demonstrates the review process in a local reference setting, rather than production enforcement or a comparative model evaluation.</em>
