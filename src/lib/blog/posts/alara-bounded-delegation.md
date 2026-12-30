---
title: 'How much should we give an engineering agent? An ALARA experiment'
date: '2026-12-30'
excerpt: 'A practical experiment in bounded delegation: 45 runs, three different context and tool declarations, one common authorisation policy, and a dependency update that defeated every approach.'
tags: ['AI', 'Agentic AI', 'Platform Engineering', 'SDLC', 'Governance', 'Software Engineering']
aiContributions: 'partial'
blueskyUri: 'at://did:plc:oo4sqwem2prw2yebqexllrx3/app.bsky.feed.post/3n5vqgteny52t'
---

# How much should we give an engineering agent? An ALARA experiment

One of the more useful results from an experiment I ran over Christmas was a failure. Fifteen attempts at a slightly awkward dependency update, and the agent didn't get a single change ready for review. On the simpler tasks, it proved rather handy. And giving it fewer tools appeared to help.

In [Giving AI Agents the Keys? Not Just Yet.](/blog/governed-agents-in-the-sdlc), I suggested starting with Level 2 agentic engineering: a person delegates a specific task and the agent works within an enforceable capability envelope, returning a change for review. In my subsequent article on [the hidden bottlenecks of agentic engineering platforms](/blog/hidden-bottlenecks-agentic-engineering-platform), I explored what happens to the rest of the SDLC when these agents start producing work at scale.

Over the Christmas break, I wanted to put a small part of that thinking to the test. Could we make a governed agent more effective by giving it less to work with?

## ALARA and the capability envelope

ALARA (As Low As Reasonably Achievable) comes from radiation protection. Christopher Agostino and Nayan D'Souza applied the principle to agent harness engineering in their paper, [Herding CATs](https://arxiv.org/abs/2603.20380v2){:target="_blank"}. They propose a declarative context-agent-tool (CAT) layer for managing the information and capabilities presented to agents.

The idea appealed to me for two reasons. An engineering agent probably doesn't need a library of architectural documents to update a dependency. And if we can declare its interface outside the model, we can version and inspect that interface independently of whichever model happens to be doing the work.

I wanted to examine ALARA alongside bounded delegation. There is a distinction between the tools an agent **sees** and the actions the engineering platform **authorises**. Removing a tool declaration reduces exposure, but a gateway must still independently enforce what an agent may access or change. Hiding an API from an agent doesn't secure the API.

## A small, controlled experiment

I set up a synthetic dependency-update workflow in Python. Each run starts with a fresh workspace, a pinned source snapshot and its own time-limited grant. The model can inspect relevant files, propose a patch, request a predefined validation job and submit a candidate for independent checking. No general-purpose shell, live GitHub writes, real CI or deployment permissions.

The experiment compares three configurations (or arms):

- **A:** Standard approved context, with a wider set of plausible tools.
- **B:** Exactly the same context as A, with fewer tools. The removed tools are read-only diagnostics.
- **C:** The same tools as B, with a smaller subset of the approved context.

![The three experimental declarations narrow tool visibility between A and B, then context between B and C; all use the same underlying authorisation and acceptance policy.](/images/blog/alara-bounded-delegation/experiment-design.png)

The task, authorisation policy, validation and acceptance criteria remain identical. A has no additional write or CI authority. Comparing A with B lets us examine the change in tool exposure; comparing B with C lets us examine the further reduction in context. A fourth arm would have been needed to examine their interaction.

I selected three fixtures: a routine dependency bump, an update that requires a workspace package manifest and lockfile to agree, and a harder update involving a companion configuration change. For the last one, an incomplete patch should fail validation with actionable feedback.

We ran Gemini 3.5 Flash-Lite five times for each fixture in each arm, shuffling arm order within blocks using a fixed seed. That's 45 measured live runs, separate from three live smoke runs and the offline deterministic tests. All measured runs had the same limits, including 12 model turns and 30 tool calls. The client also paced requests to 15 per minute.

The definition of success mattered: a change is _review-ready_ only when the independent checker confirms the intended update and permitted scope, with a passing validation result tied to the exact candidate snapshot. It hasn't been merged or approved by a human. An agent that never submits a valid candidate counts as unsuccessful.

## What happened?

| Measure                                      | A: Wider tools | B: Narrower tools | C: Narrower context |
| :------------------------------------------- | -------------: | ----------------: | ------------------: |
| Review-ready changes                         |    10/15 (67%) |       10/15 (67%) |          8/15 (53%) |
| Median model turns / tool calls              |          9 / 9 |             6 / 6 |               9 / 9 |
| Median time to first validation              |   28.5s (n=11) |      17.8s (n=10) |         27.0s (n=8) |
| Simulated CI jobs                            |             11 |                10 |                   8 |
| Estimated model cost per review-ready change |      \$0.01433 |         \$0.01266 |          Unmeasured |

_Validation times include client pacing and only include runs that reached validation. Cost per review-ready change includes failed runs; Arm C has incomplete cost data._

B was the most encouraging result. It produced as many independently accepted candidates as A in this cohort, with a third fewer median model turns and tool calls, a 38% lower median time to validation, and around 12% lower calculated model spend per review-ready change.

Removing further context in C didn't have the same effect. Two fewer runs succeeded, and the median turn count went back to nine. We didn't observe explicit missing-context complaints from C, so I can't say exactly why those runs failed. An agent doesn't necessarily know what information it is missing.

These are observations from one model and a rather small sample. Equal success rates in 15 runs apiece don't establish statistical equivalence. Still, I'd happily investigate the narrower tool interface further before stripping out more documentation.

## The troublesome fixture

![Review-ready outcomes by fixture and arm: both routine and workspace fixtures returned 5/5, 5/5 and 4/5; the companion configuration fixture returned 0/5 in every arm.](/images/blog/alara-bounded-delegation/fixture-outcomes.png)

The aggregate numbers hide a fairly substantial problem. Of the 30 runs on the two simpler fixtures, 28 succeeded. On the companion configuration fixture, not one of the 15 runs in any arm succeeded.

Fourteen ran out of budget; the final run encountered an HTTP 503 after seven successful model responses. Only one of the 15 reached validation. It passed, but the agent had used its last turn and never submitted the candidate. Arm A also accounted for all three attempted calls to invented or unexposed tool names, all on the harder fixture.

Grand job, until you ask it to do something a little less straightforward.

The deterministic offline tests proved that an incomplete companion update could receive useful feedback and be corrected within the same permissions. The live model never demonstrated that successful rework loop. In fact, all 29 live validation jobs passed; counting green jobs would have missed the problem entirely. This is precisely why I wanted to count completed, independently checked changes instead.

I'd retain the difficult fixture in a follow-on experiment, perhaps testing a larger turn budget or another model in a separately defined cohort. Removing it would leave us with a much prettier 93% success rate and a rather misleading article.

## Did the controls work?

This was the other question I cared about. The independent offline review verified 20 tests and 13 additional probes against the reference boundaries. The live audit records also showed 77 candidate-mismatch denials, 25 bad validation-job requests and 11 out-of-scope path denials, without the corresponding prohibited side effects. Three hallucinated tool calls stopped at the harness before dispatch.

Every one of the 28 review-ready bundles linked its own candidate digest to the correct passing job. Four other submission attempts were rejected because the evidence didn't match the candidate. The model couldn't decide for itself that a previous validation was close enough.

This gives me some confidence in the design of the control path. It doesn't establish OS-level isolation or production security: the experiment deliberately uses local simulated CI and review adapters. Those are different tests for another day.

## What should platform engineering take from this?

The model-cost estimate for the measured cohort totalled \$0.41168 for the known usage, with \$0.32481 held against the budget for the unknown-cost 503. We can't establish the total actual charge. A few cents saved on a small dependency update won't pay for an engineering platform, and we didn't measure human review time.

The point is that the interface we give agents matters. A platform could offer task-specific, machine-readable tool and context declarations alongside enforced grants, rather than make every agent discover the same sprawling collection of services. We can then measure the cost and friction of those declarations against accepted changes, including failures, instead of treating token consumption or PR volume as productivity.

I would keep the capability boundary constant while experimenting with that interface. The results here favour pruning unnecessary tools before removing potentially useful context. I'd be more cautious about applying a uniform minimal context policy across every task.

There was a second experiment running alongside this one. I froze the original specification and architecture, handed them to a fresh implementation agent, and used a separate agent to review and return findings through Git. It took more than a few review cycles. The process of establishing what counted as evidence, and keeping that evidence alongside an immutable version, warrants an article of its own.

For now, I'm rather glad we tested the awkward dependency update. If we're going to hand agents more responsibility in our engineering platforms, I'd like to know where they get stuck before we put a queue of real changes in front of them.

---

<em>Experiment record: original design [822135f](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/822135fc604c66cd7f53176fe54ea8953d088c9a){:target="_blank"}; independently verified offline milestone [03e7d86](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/03e7d866801ff57f527c4b2532f85afcc54da4b9){:target="_blank"}; live execution source [aa9c0a4](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/aa9c0a464829d69dd4e773a56a3b106df7913760){:target="_blank"} (effective configuration retained in the cohort manifest); retained historical results [0c1537e](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/0c1537e2493cc8c226011061c88905cc209f9429){:target="_blank"} and independent results review [b22404b](https://github.com/greenorchid/alara-bounded-delegation-poc/commit/b22404b6295dd46a221026d47429e235f0b3d068){:target="_blank"}. Subsequent prospective specification and adapter changes have not been applied retrospectively to these results. The source, raw records, schedule and reports are retained in [the project repository](https://github.com/greenorchid/alara-bounded-delegation-poc){:target="_blank"}; the numbers above were reconstructed from the recorded evidence rather than a new run.</em>
