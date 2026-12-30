export const topics = {
	'Engineering Leadership': ['engineering-platform-as-pom'],
	'Platform Engineering': [
		'keda-and-scaling-k8s',
		'fourth-pillar-observability',
		'ai-model-ingestion',
		'engineering-platform-as-pom',
		'hidden-bottlenecks-agentic-engineering-platform'
	],
	'Artificial Intelligence': [
		'2027-ai-predictions',
		'ai-model-ingestion',
		'ai-digital-futures-march-2026',
		'governed-agents-in-the-sdlc',
		'hidden-bottlenecks-agentic-engineering-platform',
		'fida-foundry-hackathon-reflection',
		'aws-breaking-barriers-challenge-2026'
	],
	'Security & Governance': [
		'axios-npm-hidden-cost-of-trust',
		'federated-compliance-with-attestations',
		'governed-agents-in-the-sdlc'
	],
	'Industry & Events': [
		'national-open-source-innovation-summit-2026',
		'ai-digital-futures-march-2026',
		'fida-foundry-hackathon-reflection',
		'aws-breaking-barriers-challenge-2026'
	]
};
export function categories(slug: string) {
	return Object.entries(topics)
		.filter(([, list]) => list.includes(slug))
		.map(([name]) => name);
}
export function summary({
	slug,
	title,
	date,
	excerpt,
	tags
}: {
	slug: string;
	title: string;
	date: string;
	excerpt: string;
	tags: string[];
}) {
	return { slug, title, date, excerpt, tags };
}
export function writing(post: Parameters<typeof summary>[0]) {
	return { ...summary(post), categories: categories(post.slug) };
}
