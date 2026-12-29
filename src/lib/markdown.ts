import { marked, type Tokens } from 'marked';
import { markedHighlight } from 'marked-highlight';
import hljs from 'highlight.js';

let headingSlugCounts = new Map<string, number>();

function stripHtmlTags(text: string): string {
	let result = '';
	let inTag = false;
	for (const char of text) {
		if (char === '<') {
			inTag = true;
		} else if (char === '>' && inTag) {
			inTag = false;
		} else if (!inTag) {
			result += char;
		}
	}
	return result;
}

/**
 * Convert heading HTML/text into a URL-friendly anchor slug.
 */
export function slugifyHeading(text: string): string {
	return stripHtmlTags(text)
		.replace(/&(?:amp|lt|gt|quot|#39|apos);/g, '')
		.toLowerCase()
		.replace(/[^\w\s-]/g, '')
		.trim()
		.replace(/[\s_-]+/g, '-');
}

function getUniqueHeadingSlug(text: string): string {
	const base = slugifyHeading(text) || 'section';
	const count = headingSlugCounts.get(base) ?? 0;
	headingSlugCounts.set(base, count + 1);
	return count === 0 ? base : `${base}-${count}`;
}

function escapeAttribute(text: string): string {
	return stripHtmlTags(text)
		.replace(/&/g, '&amp;')
		.replace(/"/g, '&quot;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.trim();
}

marked.use(
	{
		renderer: {
			heading({ tokens, depth }: Tokens.Heading) {
				const text = this.parser.parseInline(tokens);
				if (depth === 1) {
					return `<h1>${text}</h1>\n`;
				}
				const id = getUniqueHeadingSlug(text);
				const label = escapeAttribute(text);
				return `<h${depth} id="${id}" class="group scroll-mt-20">${text}<a href="#${id}" class="heading-anchor ml-2 inline-block no-underline opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100" aria-label="Link to ${label}">#</a></h${depth}>\n`;
			}
		},
		extensions: [
			{
				// support mermaid diagrams in marked via tokenizer bfore rendering
				name: 'mermaid',
				level: 'block',
				start(src: string) {
					return src.match(/^```mermaid/)?.index;
				},
				tokenizer(src: string) {
					const match = /^```mermaid\n([\s\S]+?)```/.exec(src);
					if (match) {
						const escapedContent = match[1].replace(/"/g, '&quot;');
						return {
							type: 'html',
							raw: match[0],
							text: `<pre class="mermaid" data-mermaid-src="${escapedContent}">${match[1]}</pre>`
						};
					}
				}
			},
			{
				// support Kramdown-style {:target="_blank"} on markdown links
				name: 'linkWithTarget',
				level: 'inline',
				start(src: string) {
					return src.match(/\[/)?.index;
				},
				tokenizer(src: string) {
					const match =
						/^\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\{:\s*target=["']_blank["']\s*\}/.exec(src);
					if (match) {
						return {
							type: 'linkWithTarget',
							raw: match[0],
							href: match[2],
							title: match[3] || '',
							tokens: this.lexer.inlineTokens(match[1])
						};
					}
				},
				renderer(token: Tokens.Generic) {
					const text = this.parser.parseInline(token.tokens || []);
					const href = escapeAttribute(String(token.href || ''));
					const titleAttr = token.title ? ` title="${escapeAttribute(String(token.title))}"` : '';
					const externalIcon =
						'<svg xmlns="http://www.w3.org/2000/svg" class="ml-1 inline-block h-3.5 w-3.5 align-text-top" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6m4-3h6v6m-11 5L21 3" /></svg>';
					return `<a href="${href}"${titleAttr} target="_blank" rel="noopener noreferrer">${text}${externalIcon}<span class="sr-only"> (opens in a new tab)</span></a>`;
				}
			}
		]
	},
	//syntvax highlighting
	markedHighlight({
		langPrefix: 'hljs language-',
		highlight(code: string, lang: string) {
			const language = hljs.getLanguage(lang || '') ? lang : 'plaintext';
			return hljs.highlight(code, { language }).value;
		}
	})
);

/**
 * Robust browser-safe frontmatter parser.
 * Handles simple key: value pairs and multiline lists.
 */
export function parseFrontmatter(frontmatter: string): Record<string, unknown> {
	const data: Record<string, unknown> = {};
	const lines = frontmatter.split('\n');

	let currentKey: string | null = null;
	let currentList: string[] = [];
	let inList = false;

	lines.forEach((line) => {
		const trimmed = line.trim();
		if (!trimmed) return;

		// Check for key: value or key: start of list
		const colonIndex = line.indexOf(':');

		if (colonIndex > 0 && !trimmed.startsWith('-')) {
			// Save previous list if any
			if (inList && currentKey) {
				data[currentKey] = currentList;
			}

			const key = line.slice(0, colonIndex).trim();
			let value = line.slice(colonIndex + 1).trim();

			// Handle bracketed lists [tag1, tag2]
			if (value.startsWith('[') && value.endsWith(']')) {
				data[key] = value
					.slice(1, -1)
					.split(',')
					.map((s) => s.trim().replace(/^['"]|['"]$/g, ''));
				inList = false;
				currentKey = null;
			} else if (value.startsWith('[') || !value) {
				// Start of a multiline list
				inList = true;
				currentKey = key;
				currentList = [];
				if (value.startsWith('[')) {
					const rest = value.slice(1).trim();
					if (rest) currentList.push(rest.replace(/,$/, '').replace(/^['"]|['"]$/g, ''));
				}
			} else {
				// Simple value
				if (value.startsWith("'") || value.startsWith('"')) value = value.slice(1, -1);
				data[key] = value;
				inList = false;
				currentKey = null;
			}
		} else if (inList && currentKey) {
			switch (true) {
				case trimmed.startsWith('-'):
					currentList.push(
						trimmed
							.slice(1)
							.trim()
							.replace(/^['"]|['"]$/g, '')
					);
					break;
				case trimmed === '[' || trimmed === '],':
					// Skip
					break;
				case trimmed === ']' || (trimmed.startsWith(']') && trimmed.length === 1):
					data[currentKey] = currentList.filter((item) => item !== '[' && item !== ']');
					inList = false;
					currentKey = null;
					break;
				default: {
					const cleaned = trimmed
						.replace(/,$/, '')
						.replace(/^['"]|['"]$/g, '')
						.trim();
					if (cleaned && cleaned !== '[' && cleaned !== ']') {
						currentList.push(cleaned);
					}
					if (trimmed.endsWith(']')) {
						data[currentKey] = currentList;
						inList = false;
						currentKey = null;
					}
					break;
				}
			}
		}
	});

	if (inList && currentKey) {
		data[currentKey] = currentList;
	}

	return data;
}

export function calculateReadingTime(text: string): number {
	const wordsPerMinute = 200;
	const words = text.trim().split(/\s+/).length;
	return Math.ceil(words / wordsPerMinute);
}

export function renderMarkdown(content: string): string {
	headingSlugCounts = new Map<string, number>();
	const html = marked(content) as string;
	return html.replace(/<h1[^>]*>.*?<\/h1>/i, '');
}

export interface MarkdownResult<T> {
	data: T;
	content: string;
	html: string;
}

export function parseMarkdown<T>(content: string): MarkdownResult<T> {
	const parts = content.split(/^---/m);

	if (parts.length >= 3) {
		const frontmatterSection = parts[1].trim();
		const markdownContent = parts.slice(2).join('---').trim();
		return {
			data: parseFrontmatter(frontmatterSection) as T,
			content: markdownContent,
			html: renderMarkdown(markdownContent)
		};
	}

	return {
		data: {} as T,
		content: content,
		html: renderMarkdown(content)
	};
}
