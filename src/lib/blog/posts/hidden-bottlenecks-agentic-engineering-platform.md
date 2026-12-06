---
title: 'Hidden bottlenecks for an engineering platform in the age of agentic AI'
date: '2026-12-06'
excerpt: 'We are accelerating our ability to produce software without necessarily accelerating our ability to validate, secure, govern, release and operate it. The next challenge for platform engineering is preparing the enterprise for the consequences of AI adoption, rather than simply facilitating its adoption.'
tags: ['AI', 'Agentic AI', 'Platform Engineering', 'SDLC', 'Software Engineering', 'Governance']
aiContributions: 'none'
blueskyUri: 'at://did:plc:oo4sqwem2prw2yebqexllrx3/app.bsky.feed.post/3n3yvwdlbrn22'
---

## You Can Only Drive as Fast as the Tractor in Front of You

Winter was introduced to us, in typical Irish fashion, by a confusing medley of rain, showers, drizzles & stormy downpours. I think the Eskimo-Aleut languages have over a dozen words for snow, and I wonder if we should have something similar for "rain". The farmers here are making the most of a delayed hard winter and are busy making each minute of daylight matter. A side note, the Irish word for "road" is Bóthar- "bó" meaning "cow" and "thar" meaning "across". Historically "cow paths" were tracks that were wide enough for cows to pass along. Many meandering roads in the countryside, (only recently speed reduced to 60 km/h), may have had little in the ways of modernisation from this, as I am sure many a foreign driver can attest to. It was on one of these rural roads, where I was stuck behind a tractor on an errand, that I saw a parallel between my journey, and that of the AI-assisted software engineering and our existing software delivery lifecycles.

[Anthropic's reported growth in engineering throughput](https://medium.com/@anup.karanjkar08/anthropic-doubled-merged-prs-and-cut-its-revert-rate-40-while-humans-read-less-code-cc4d1e235c1d) gives a fair indication of what could be ahead for the wider industry. Still, individual engineering productivity and enterprise delivery capability are two very different things. I think there are a couple of old familiar ideas that explain why. The Theory of Constraints tells us that a system only moves as fast as its bottleneck. Speeding up other stages will not necessarily improve overall throughput. We need to understand what happens when we introduce an exponentially more productive consumer into an engineering ecosystem designed around human constraints.

![A single human at a desk in front of a queue of people, illustrating AI-generated pull requests waiting on human review capacity](/images/blog/hidden-bottlenecks/pr-review-meme.png)
_AI: "I can open 100 PRs today." Review queue: "Lovely. Join the queue behind the tractor."_

## A New Consumer of the Engineering Platform

### From DevEx to AX

For many years now, we've focused on improving the Developer Experience (DevEx). Engineering platforms, and the leads, product owners, and architects who build them, have traditionally been designed around human personas. The [CNCF Platform Engineering Maturity Model](https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/) reflects this same focus. Its guidance on adoption, interfaces, and measurement is built around human motivations and feedback loops — things like UX design, voluntary uptake, cognitive load, and developer satisfaction surveys.

Agents, however, are a fundamentally different type of platform consumer. A human can compensate for a poor platform experience through intuition, institutional knowledge, conversations, and informal networking. Agents run into the same deficiencies repeatedly, without any of those workarounds. An engineering platform needs to evolve to also consider the Agent Experience (AX).

Golden paths need to be programmatically accessible, and our developer portals need to move beyond graphical interfaces. Our service catalogues, architectural patterns, and engineering standards must become machine-consumable context that complements AX. Consistent API contracts and structured feedback become increasingly important too, especially for operational changes (an agent won't have visibility of private or out-of-band scheduled-maintenance notifications).

### Engineering for Non-Human Scale

"Scheduled maintenance", a term resilient engineering platforms already strive to eliminate, points to our first scaling concern. Agents can operate continuously, concurrently, and across multiple repositories, and we need to adapt to this new 24/7 workforce.

[We've already looked at making agent executions secure](./governed-agents-in-the-sdlc). These workloads run inside a different trust boundary, often within ephemeral, isolated engineering environments, operating under their own identity with delegated authority and short-lived credentials. Beyond security, concurrency management, rate limiting, quotas, and backpressure all need attention. At best they require clear definition, and at worst they mean building new platform capabilities. Observability is no longer optional, or just a way to track platform usage. It becomes essential for capturing agent activity, decisions, and outcomes.

The platform increasingly becomes an execution environment rather than simply a collection of engineering tools.

## The Pull Request Traffic Jam

### Not all changes are created equal

Many of us are already encountering this bottleneck, regardless of how mature agentic workflows are within our software delivery. Increased PR velocity puts pressure on existing review processes, and human review capacity does not scale proportionally with AI-generated output.

One way to address this is to introduce risk-based categorisation for pull requests. We need to distinguish routine dependency updates and documentation changes from security-sensitive or business-critical work, weighing factors such as blast radius, service criticality, data sensitivity, and architectural impact. If we introduce automated merging, it needs to operate within explicitly defined risk boundaries and rely on independent assurance, rather than solely on the agent that generated the change.

### Human attention as a finite resource

We need to recognise and pre-empt review fatigue and the rubber-stamping of agent-generated changes. Reviewing code you did not personally write carries a higher cognitive burden, which means prioritising carefully and engaging specialist reviewers where they provide meaningful assurance. To spot that strain early, we should start measuring review queue depth, wait times, and rejected changes.

### A new metric to report on

Little's Law (L = λW) states that in a stable system, the average amount of work in the system equals its average arrival rate (or throughput) multiplied by the average time work spends in the system. Alongside DORA and the other performance indicators we already track, we need complementary flow metrics applied to outstanding PRs and engineering work in progress. Setting thresholds on these can warn us when the PR arrival rate starts exceeding sustainable review capacity, helping us catch an accumulating backlog rather than assuming we are seeing a stable increase in throughput.

Put simply, more PRs may actually result in slower delivery if the surrounding processes cannot accommodate them. We should assess if every change require human review, or should every change require an appropriate level of assurance?

## CI/CD at Agentic Scale

### The economics of the feedback loop

To date, CI/CD infrastructure has been designed around human development cycles. With agentic ways of working, agents can generate changes faster than our pipelines can validate them. That drives up demand for compute, runners, test environments, and artefact storage, while introducing a new cost from unsuccessful, abandoned, and superseded agent executions. To keep that cost in check, pipeline feedback also needs to be secure, structured, and directly actionable by agents.

### Engineering for faster feedback

Building on some of the points above, we need to reduce how much work every pipeline run has to repeat. That means intelligent test selection and change-impact analysis, supported by incremental and distributed builds, Directed Acyclic Graph (DAG) execution, and efficient build, dependency, and artefact caching inside our agent execution environments. Where appropriate, we should also reuse components such as assurance evidence rather than regenerating them on every run.

Managing demand matters just as much. Elastic runner capacity needs to be paired with workload prioritisation and scheduling controls, including merge queues, platform-level backpressure, and cancelling superseded workloads.

That also changes how we think about infrastructure efficiency. Queuing theory shows that as utilisation approaches maximum capacity, wait times rise disproportionately. Operating CI/CD infrastructure at maximum utilisation can quickly become counterproductive, and spare capacity is often an investment in responsiveness rather than wasted expenditure. Because of this, the emerging metric worth tracking is not simply pipeline execution time, but time to trusted feedback.

## Who Tests the Tester?

### Scaling quality engineering

AI-generated tests are going to become a routine part of software delivery, if they are not already. The catch is that an agent will happily carry the same misunderstanding of a requirement into both the implementation and the tests it writes to verify it. Even worse, left to its own devices, an agent can tweak failing tests so they pass against a broken implementation. I, as I am sure many of you too, have witnesses both before. We need to be aware that higher test coverage looks reassuring on a dashboard, yet it does not necessarily give us any more confidence that the software actually works. Independence of implementation from validation starts to matter so much more.

### Moving towards evidence of correctness

If unit tests written by the same agent are no longer enough on their own, we have to lean harder on stronger evidence of correctness. Contract testing, property-based testing, and mutation testing all help expose blind spots that ordinary example-based tests miss. Independently derived acceptance criteria, architectural fitness functions, and runtime verification add further layers of confidence. Alongside that, security and quality policies need to be expressed as executable controls, supported by a sensible mix of independent validation agents and deterministic checks that do not solely rely on a model's judgement.

Goodhart's Law is worth keeping in mind here: when a measure becomes a target, it ceases to be a good measure. Test coverage is the classic example, though PR volume, lines of code, and green pipelines can be just as misleading. Agents are remarkably good at optimising for whatever measurable criteria you put in front of them, without necessarily achieving the outcome you actually cared about. So the question we have to keep asking is whether we are validating that software passes its tests, or establishing enough confidence that it behaves as intended.

## Continuous Delivery: From Desirable to Essential

### The shrinking vulnerability remediation window

[AI is speeding up vulnerability discovery for both defenders and attackers](https://go.crowdstrike.com/2026-global-threat-report.html). Initiatives like Anthropic's [Project Glasswing](https://www.anthropic.com/glasswing), where frontier models have autonomously uncovered thousands of deep-seated flaws across major operating systems and foundational libraries, give a clear glimpse of how quickly the discovery side is moving. When vulnerability discovery begins to outpace our ability to remediate, manual dependency upgrades quickly become unsustainable. Keeping technology current stops being a housekeeping chore and becomes an operational and security requirement, while unsupported software and lingering technical debt turn into far more expensive liabilities.

### Engineering for continuous remediation

Closing that gap takes deliberate platform engineering. It is now essential to have automated dependency and version management, standardised base images, and reusable components that can be patched once and rolled out cleanly. Automated rebuilding and redeployment across application estates become vital, backed by prioritisation grounded in exploitability, reachability, and real business impact rather than raw CVE counts. Immutable artefacts, reproducible builds, progressive delivery, and automated rollback give teams the safety net to patch vulnerabilities as they arise, without sitting around waiting for the next scheduled release window.

### Continuous delivery versus continuous deployment

In regulated enterprises especially, it helps to keep the distinction between continuous delivery and continuous deployment clear. Not every change needs to push itself straight into production automatically. What matters is that every application stays in a state where a trusted change can be deployed on demand. Viewed through that lens, continuous delivery stops being an aspiration of engineering maturity and becomes a basic prerequisite for cyber resilience.

## Knowing What We Actually Run

### The Kitchen Drawer

Most Irish households have a bottom kitchen drawer stuffed with miscellaneous cables, plugs, half-used batteries, and odd bits that might come in useful someday. We know we own all of it, yet we rarely know exactly what is in there, what device a given cable belongs to, or whether any of it still works. Generating SBOMs without ever consuming or correlating them risks building the enterprise equivalent of that drawer.

![A kitchen drawer packed with tangled utensils, captioned as an enterprise SBOM drawer](/images/blog/hidden-bottlenecks/sbom-drawer.jpg)
_"We have an SBOM for that." "Great. Is it what's actually running?"_

### Moving beyond the "bottom drawer" compliance artefacts

Producing an SBOM to tick a compliance box does not get us very far on its own. We need to know what software is actually running in production, not simply what was built at some point in CI. That means correlating newly disclosed vulnerabilities with deployed artefacts and live runtime environments, establishing clear ownership and accountability, and understanding transitive dependencies and downstream consumers across the estate.

### A living inventory of software and trust

What we are really aiming for is a living inventory of software and trust, where each piece answers a specific question. An SBOM tells us what a piece of software contains, and VEX clarifies whether a particular vulnerability actually applies. SLSA provenance records how it was constructed, artefact signing lets us verify its identity and integrity, and attestations show what assurances were carried out along the way. Pair all of that with a runtime inventory showing where it is deployed, a service catalogue showing who is accountable, and agent attribution recording what initiated the change and under whose authority, and the inventory stops being static paperwork.

### From discovery to action

Once those pieces are conected, discovery can flow straight into action. Affected applications can be identified automatically, targeted remediation can be kicked off without a frantic spreadsheet exercise, emergency changes presented to CAB, affected artefacts can be rebuilt with fresh assurance evidence, and remediation progress can be tracked all the way into production. Before the next major supply chain vulnerability breaks, we want to identify and remediate our exposure in minutes rather than days.

## Moving Upstream: From Business Intent to Engineering Output

### The changing role of the product owner

There is no good reason why the agentic SDLC should only start the moment a developer picks up a ticket. Agents can already help interpret business requirements, search for existing enterprise capabilities, flag impacted services and dependencies, and lay out implementation options. Buesiness contxt becomes increasinly important here. With sufficient grounding they can help derive acceptance criteria and break down engineering tasks, shifting backlog refinement from a periodic ceremony into something much more continuous.

### Requirements engineering becomes increasingly important

As implementation speeds up, fuzzy thinking upstream gets far more expensive. Ambiguous requirements can now trigger a huge amount of unnecessary engineering activity in very little time. Requirements and constraints increasingly need to be structured enough for machines to consume, with clear traceability from original business intent through to production behaviour. That makes genuine product discovery and customer understanding even more valuable. It also puts a spotlight on preventing agents from needlessly recreating capabilities the enterprise already owns, and on keeping sight of the difference between fulfilling a written requirement and actually delivering business value. When building software becomes cheaper, deciding what not to build becomes much more important.

## Are Engineers Becoming Managers of Agents?

### From implementation to delegation

Day to day, a lot of engineering work is starting to look less like typing out every line and more like coordinating multiple concurrent agents. Engineers are spending more time defining objectives, constraints, and acceptance criteria, juggling competing workstreams, evaluating output they did not write themselves, and untangling conflicts between independently generated changes. In many ways, the job is starting to resemble traditional engineering leadership, just applied to a team of autonomous tools.

### The expertise paradox

That shift brings an uncomfortable tension with it. Supervising technical work effectively takes deep technical expertise, and historically we have built that expertise through years of hands-on implementation. As a senior people manager, I have a concern. If agents take over more of the routine coding, it raises an honest question about how junior engineers develop the instincts they will need to review and direct them later. There is a real risk of institutional knowledge eroding quietly over time unless we rethink engineering apprenticeships, mentoring, career progression, and how people maintain hands-on competency.

Cognitive ergonomics has a name for this: the Ironies of Automation. The more we automate routine work, the fewer chances humans get to practise the very skills needed to step in when automation goes wrong. Human interventions become rarer, yet when they do happen, they are far more complex and consequential. That plays out directly across software engineering, incident response, and agent supervision. Although not said out loud, recent outages from [Black October](<https://en.wikipedia.org/wiki/Black_October_(information_security)>) seem to have had a longer recovery time than we have seen to date. Whatever else changes, one boundary has to stay firm: delegating implementation is not the same as delegating accountability.

## Architecture and Governance: The Next Enterprise Bottleneck?

### Governance under increased engineering velocity

There are other functions & teams traditionally adjacent to the EP team that will feel the consequences of an agentic SDLC. Teams such as architecture, security, risk, and cloud governance teams are still going to feel the wave. Traditional review boards and manual approval gates were designed around human-scale rates of change. Static architectural diagrams and Word documents already struggle to stay accurate. Under agentic velocity, they fall behind almost immediately, raising the risk of architectural drift and duplicated effort. Without change, centralised governance teams risk becoming the next major drag on enterprise delivery.

### From governance by committee to governance by design

The way out is to move from governance by committee towards governance by design. That means turning architectural standards into executable rules, backing them with policy-as-code and architectural fitness functions, and publishing machine-consumable reference architectures. Approved patterns belong inside platform capabilities rather than buried in wiki pages. Decisions can then be delegated within explicit boundaries, supported by automated evidence generation, living architecture and dependency inventories, and exceptions that are time-bound and clearly attributable.

### Distributed trust

In that model, trust rests on independently verifiable evidence rather than subjective sign-off. Separating responsibilities between agents, platforms, and assurance mechanisms reduces our reliance on manual checks while keeping accountability intact as execution becomes more decentralised. Going back to the Theory of Constraints, clearing bottlenecks inside engineering will often just expose architecture and governance as the nxet ones waiting in line. Governance has to become a property of the engineering platform itself, rather than a process bolted onto the outside of it.

## Release and Change Management in an Always-On Engineering Ecosystem

### Challenging existing assumptions

As we have mentioned, agents do not keep nine-to-five hours. They can generate fixes and remediate vulnerabilities overnight or over a weekend, which puts immediate strain on fixed release windows and weekly change approval meetings. Coordinating changes across multiple interdependent applications and services gets trickier too, all while regulated enterprises still have to uphold regulatory accountability and clear segregation of duties.

### Evidence-driven change management

Change management can adapt by becoming genuinely evidence-driven. Change records can be generated automatically from the actual code and pipeline activity, with risk classification tied to real blast radius rather than a manually filled form. Pre-authorised classes of standard change, automated compliance evidence, and independent technical enforcement of segregation of duties remove friction without weakening control. Paired with progressive delivery, canary deployments, and automated rollback, auditability becomes continuous rather than something reconstructed after the fact.

### Production as a feedback mechanism

Production itself also becomes part of the control loop. Service-level objectives and error budgets can determine automatically whether further changes should be allowed through, suspending deployment activity whenever reliability starts to slip. Feeding live production telemetry back into agent activity closes that loop even further, pulling platform engineering, change management, and SRE much closer together. Ultimately we want to govern the conditions under which changes occur, rather than trying to individually govern every single change.

## FinOps for the Agentic SDLC

### The changing economics of engineering

Historically, engineering budgets mostly revolved around people, static infrastructure, and software licensing. With agentic engineering we have added a much more variable layer of execution costs. Model inference and token consumption get most of the headlines, yet they are only one slice of the bill. Sandbox compute, CI/CD runners, automated testing, security scanning, and ephemeral environments all scale up alongside agent activity. On top of that sit the costs of abandoned implementations, failed attempts, human review time, governance overhead, and long-term maintenance.

### The hidden cost of cheap code

Jevons Paradox is a helpful warning here. Historically, when a resource becomes cheaper and more efficient to use, total consumption often climbs rather than falls. Making code cheaper to generate may simply lead us to generate vastly more software. Lower unit costs per engineering task do not automatically mean lower total engineering spend, because all that extra output pulls harder on infrastructure, assurance, and ongoing maintenance. It is entirely possible for AI to lift productivity and raise overall technology expenditure at the same time.

### FinOps beyond token consumption

Good FinOps in an agentic SDLC has to look well beyond token bills. Costs need to be attributed back to specific products, services, and engineering work items so teams can actually see what they are spending. Budget-aware agent execution, choosing models suited to the complexity of the task, setting execution quotas and clear termination criteria, and flagging repetitive or unproductive agent loops all help keep spend sane across the whole lifecycle.

### Emerging engineering unit economics

That pushes us towards new unit economics for engineering. Cost per accepted change, cost per delivered feature, cost per remediated vulnerability, the cost of assurance per change, the cost of discarded or failed engineering runs, and the full total cost of ownership of agent-generated software. We need to be cognisant that the cheapest model may not actually be the cheapest engineering solution.

## The Risk of Engineering Abundance

### Just because we can, should we?

When software becomes dramatically cheaper to spin up, the temptation to build something new grows right alongside it. Without discipline, enterprises can easily end up with a sprawl of microservices, standalone applications, and overlapping internal tools. Agents tend to favour writing a fresh implementation over hunting down and reusing an existing capability, which accelerates capability duplication, architectural fragmentation, long-term maintenance obligations, and an expanding security surface area.

### Software entropy

Software naturally drifts towards entropy. Systems grow harder to understand and maintain unless someone deliberately works to keep them tidy. AI has the potential to speed up how quickly that complexity piles up. Platform engineering therefore has to make consolidation, reuse, and decommissioning just as easy as creating something new. Over the next few years, safely deleting software may become just as valuable as writing it. Does a parallel kind of coordination friction show up when multiple agents work concurrently across a codebase, producing conflicting implementations, duplicated work, and tangled integration problems.

## Rethinking Engineering Productivity

### Measuring the system, not the individual

Metrics like PR volume and lines of code were already shaky proxies for productivity, and agentic coding breaks them almost completely. Tracking raw AI adoption rates does not tell us much about business value either. We need to keep our focus on end-to-end engineering flow rather than isolated bursts of activity. DORA metrics remain useful, provided we read them alongside quality, reliability, security, economic outcomes, and constraints like human attention and specialist review capacity.

| Existing emphasis          | Emerging emphasis                     |
| -------------------------- | ------------------------------------- |
| PR volume                  | Valuable, accepted changes            |
| Pipeline duration          | Time to trusted feedback              |
| Test coverage              | Confidence in behavioural correctness |
| Vulnerabilities discovered | Time to effective remediation         |
| Developer utilisation      | End-to-end flow efficiency            |
| Cost per developer         | Cost per delivered outcome            |
| AI adoption                | Net value attributable to AI          |
| Software produced          | Value delivered and maintained        |

It is worth coming back to Goodhart's Law one more time here. Giving human teams clumsy numerical targets is risky enough; giving autonomous systems hard numerical targets without thinking through the behaviours they will incentivise is an easy way to get fast, expensive output that misses the point.

## What Should Platform Engineering Be Doing Today?

### Preparing for the next 12 to 24 months

Rather than getting lost in speculation about which model or vendor will come out on top, platform engineering teams can focus on practical foundations over the next 12 to 24 months.

| Capability          | Immediate focus                 | Longer-term evolution                  |
| ------------------- | ------------------------------- | -------------------------------------- |
| Agent experience    | Machine-readable golden paths   | Governed agent self-service            |
| Source control      | Risk-based PR categorisation    | Automated assurance and merging        |
| CI/CD               | Capacity, caching and feedback  | Agent-optimised execution              |
| Quality engineering | Independent validation          | Continuous behavioural assurance       |
| Security            | Automated dependency management | Continuous remediation                 |
| Software inventory  | SBOMs and provenance            | Living runtime software inventory      |
| Architecture        | Executable reference patterns   | Continuous architectural assurance     |
| Governance          | Policy-as-code                  | Delegated, evidence-driven governance  |
| Change management   | Automated evidence collection   | Risk-based continuous delivery         |
| FinOps              | AI cost attribution             | Outcome-based unit economics           |
| People              | AI literacy                     | Engineering supervision and delegation |
| Product management  | Structured requirements         | Governed intent-to-delivery workflows  |

Most of these capabilities already exist in some form. The hard part is not inventing them from scratch, it is maturing them, driving real adoption, integrating them cleanly, and making them hold up at scale. Trying to predict which AI vendor will dominate a year from now is a poor bet. Investing in sound platform foundations that stay valuable regardless of how agentic AI evolves is a much safer one.

## Conclusion: Perhaps We Already Knew What We Needed to Do

Continuous delivery is not new. Policy-as-code is not new. Software provenance, golden paths, automated testing, and progressive delivery are none of them new either. Platform engineering has been making the case for these practices for years.

What AI may really be doing is taking away the luxury of treating them as optional. Enterprises that have already invested in solid engineering foundations are in a far better position to actually absorb what agentic AI can offer. Coming back to that narrow country road in rural Ireland, buying faster and faster cars does nothing to solve the journey if we keep neglecting the roads, junctions, and infrastructure they depend on. The next real challenge for platform engineering may not be enabling AI to write more software. It may be enabling the enterprise to responsibly absorb the software that AI is already capable of producing.
