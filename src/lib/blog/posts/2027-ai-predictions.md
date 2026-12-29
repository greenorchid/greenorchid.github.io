---
title: '2027 Predictions - When AI Stops Assisting and Starts Acting'
date: '2026-12-28'
excerpt: 'Predictions for AI in 2027, where we will witness the evolution of AI from assistant to autonomous actor and the supporting changes around agent identity, trust and accountability, and the need for durable, governed long-horizon agents.'
tags: ['AI', 'Predictions', '2027', 'Artificial Intelligence']
aiContributions: 'partial'
# Optional: blueskyUri: 'https://example.com/post'
blueskyUri: 'at://did:plc:oo4sqwem2prw2yebqexllrx3/app.bsky.feed.post/3n5qivyqwvz2c'
---

# 2027 Predictions for AI

It's pretty much on-trend right now to have an outlook on the year ahead. So here are some thoughts on what to expect from AI in 2027. One clear theme has been emerging, platforms must evolve once agents become actors rather than assistants. This is a theme I’ve explored in a previous [governed-agents](./governed-agents-in-the-sdlc) post but feels like it’s hitting the mainstream now. To support this, I feel there are three main areas where we'll see significant change:

- the shift from AI answering to AI acting, and from augmenting humans to greater autonomy.
- How can we ensure long-horizon agents and governance moving upstream into design and delegation.
- Agent identity, certification, trust and accountability.

## Agent lifetime ≠ compute lifetime.

Long-horizon agents need durable state, resumable execution, revocable permissions and recovery without repeating side effects. Temporal’s [emerging agent infrastructure](https://temporal.io/blog/temporal-agent-harness-durable-agent-infrastructure?utm_source=chatgpt.com){:target="_blank"} is a concrete signal.

## Agents become a first-class cloud workload type.

The Kubernetes pod may remain an execution unit, but not the unit of agent identity, scheduling or lifecycle. CNCF’s [Agent Substrate](https://www.cncf.io/projects/agent-substrate/){:target="_blank"} illustrates the emerging abstraction. I can foresee number of new/VC investments in this space emerging in 2027. We've laboured on this before around the [execution environments](./governed-agents-in-the-sdlc#a-fresh-workspace-every-time) of these agents.

## The agent-native web.

We've captured this [before](./hidden-bottlenecks-agentic-engineering-platform#a-new-consumer-of-the-engineering-platform). AI is a new kind of consumer. Websites and internal platforms increasingly expose explicit actions rather than forcing agents to interpret human-facing screens. [Chrome’s WebMCP](https://developer.chrome.com/docs/ai/webmcp/compare-mcp){:target="_blank"} is a useful example. Note, I'm explicitly stating that interoperability does not remove the need for authorisation. We have repeatedly made systems easier for machines to interact with, then had to strengthen the authorization boundary. The agent-native web must avoid repeating that cycle. (E.g. [WordPress & XML-RPC](https://wordpress.org/news/2020/10/wordpress-5-5-2-security-and-maintenance-release/){:target="_blank"}, [GitLab & GraphQL 04/2026](https://docs.gitlab.com/releases/patches/patch-release-gitlab-18-10-3-released/){:target="_blank"})

## The agent supply chain.

Again, we've picked up on this [before](./hidden-bottlenecks-agentic-engineering-platform#knowing-what-we-actually-run) via some mandatory changes required to support an agentic enginering platform. As skills, tools, context and sandbox components become portable, expect versioning, provenance and assurance of the complete agent configuration, not just the model. AAIF’s [new projects](https://www.linuxfoundation.org/press/agentic-ai-foundation-announces-four-new-projects-agent-skills-open-responses-openenv-and-opensandbox?utm_source=chatgpt.com){:target="_blank"} support that direction.

## Handover Protocol is via spec-driven development.

I (and others) are starting to implement & develop using spec-driven development (e.g. [spec-driven development with AI](https://blog.github.com/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/{:target="_blank"})). In 2027, I believe this will become an agent handover protocol. Architecture, requirements and acceptance criteria become contracts between specialist agents, with feedback loops back to design owners. I'll be sharing my [ALARA experiment](https://github.com/greenorchid/alara-bounded-delegation-poc){:target="_blank"} results soon, which demonstrates this concept.

## Original intent will be handcuffed to all AI actions.

Delegated intent must travel with the action. An agent buying a ticket for up to €60 before Friday needs more than an identity. The merchant must be able to verify the authority for that specific transaction. FIDO’s [AP2 and Verifiable Intent work](https://fidoalliance.org/building-the-trust-layer-for-agentic-payments-with-ap2-and-verifiable-intent/){:target="_blank"} is an early signal. This extends your capability-envelope concept beyond the organisational boundary. System Under Test's youtube channel had a great Titanic-inspired demonstration of this [3 AI's trapped in a Loop](https://www.youtube.com/watch?v=1z6VC9W-YWE){:target="_blank"}

## Autonomous AI... eventually...

Autonomy will be earned, not switched on. Platforms could define task-specific reliability thresholds for progressing from assisted to autonomous execution. METR’s [time-horizon research](https://metr.org/time-horizons/?utm_source=chatgpt.com){:target="_blank"} offers a useful starting point, but completing a long benchmark task half the time isn't a production reliability guarantee.
