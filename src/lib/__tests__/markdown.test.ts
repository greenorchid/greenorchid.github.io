import { describe, it, expect } from 'vitest';
import {
	parseMarkdown,
	calculateReadingTime,
	renderMarkdown,
	parseFrontmatter,
	slugifyHeading
} from '../markdown';

describe('markdown utility', () => {
	describe('parseFrontmatter', () => {
		it('should parse simple key-value pairs', () => {
			const frontmatter = `title: "Test Post"\ndate: 2026-02-08\nexcerpt: Sample excerpt`;
			const result = parseFrontmatter(frontmatter);
			expect(result).toEqual({
				title: 'Test Post',
				date: '2026-02-08',
				excerpt: 'Sample excerpt'
			});
		});

		it('should handle quoted strings with colons', () => {
			const frontmatter = `title: "Test: Subtitle"\nnotes: 'Some: notes'`;
			const result = parseFrontmatter(frontmatter);
			expect(result).toEqual({
				title: 'Test: Subtitle',
				notes: 'Some: notes'
			});
		});

		it('should parse bracketed lists [tag1, tag2]', () => {
			const frontmatter = `tags: [tag1, tag2, "tag 3"]`;
			const result = parseFrontmatter(frontmatter);
			expect(result.tags).toEqual(['tag1', 'tag2', 'tag 3']);
		});

		it('should parse multiline Prettier-style bracketed lists', () => {
			const frontmatter = `tags:\n  [\n    'tag1',\n    'tag2',\n    "tag3"\n  ]`;
			const result = parseFrontmatter(frontmatter);
			expect(result.tags).toEqual(['tag1', 'tag2', 'tag3']);
		});

		it('should parse bulleted lists', () => {
			const frontmatter = `categories:\n  - Category 1\n  - Category 2`;
			const result = parseFrontmatter(frontmatter);
			expect(result.categories).toEqual(['Category 1', 'Category 2']);
		});

		it('should parse bulleted lists where items contain colons', () => {
			const frontmatter = `ingredients:\n  - Eggs: 2\n  - Milk: 250 ml`;
			const result = parseFrontmatter(frontmatter);
			expect(result.ingredients).toEqual(['Eggs: 2', 'Milk: 250 ml']);
		});

		it('should handle empty or malformed input gracefully', () => {
			expect(parseFrontmatter('')).toEqual({});
			// @ts-expect-error testing invalid input
			expect(() => parseFrontmatter(null)).toThrow();
		});

		it('should handle standalone brackets correctly', () => {
			// Test the fix for the '[' bug
			const frontmatter = `tags:\n  [\n    'tag1'\n  ]`;
			const result = parseFrontmatter(frontmatter);
			expect(result.tags).toEqual(['tag1']);
		});
	});

	describe('calculateReadingTime', () => {
		it('should return 1 for short text', () => {
			expect(calculateReadingTime('Hello world')).toBe(1);
		});

		it('should calculate time correctly for long text', () => {
			const longText = 'word '.repeat(500); // 500 words
			expect(calculateReadingTime(longText)).toBe(3); // 500 / 200 = 2.5 -> 3
		});
	});

	describe('slugifyHeading', () => {
		it('should convert heading text into a lowercase hyphenated slug', () => {
			expect(slugifyHeading('Not all changes are created equal')).toBe(
				'not-all-changes-are-created-equal'
			);
		});

		it('should strip punctuation and inline HTML tags', () => {
			expect(slugifyHeading('What is <code>marked</code>? (Part 1!)')).toBe(
				'what-is-marked-part-1'
			);
		});
	});

	describe('renderMarkdown', () => {
		it('should render basic markdown to HTML with heading anchors', () => {
			const content = '## Hello\nWorld';
			const html = renderMarkdown(content);
			expect(html).toContain('<h2 id="hello"');
			expect(html).toContain('href="#hello"');
			expect(html).toContain('aria-label="Link to Hello"');
			expect(html).toContain('<p>World</p>');
		});

		it('should render linkable anchor IDs for H3 headings', () => {
			const content = '### Not all changes are created equal';
			const html = renderMarkdown(content);
			expect(html).toContain('<h3 id="not-all-changes-are-created-equal"');
			expect(html).toContain('href="#not-all-changes-are-created-equal"');
			expect(html).toContain('group-hover:opacity-100');
		});

		it('should deduplicate identical heading slugs within the same document', () => {
			const content = '## Summary\n\nText\n\n## Summary\n\nMore text\n\n### Summary';
			const html = renderMarkdown(content);
			expect(html).toContain('id="summary"');
			expect(html).toContain('id="summary-1"');
			expect(html).toContain('id="summary-2"');
		});

		it('should reset duplicate heading counters across separate renderMarkdown calls', () => {
			const first = renderMarkdown('## Intro');
			const second = renderMarkdown('## Intro');
			expect(first).toContain('id="intro"');
			expect(second).toContain('id="intro"');
			expect(second).not.toContain('id="intro-1"');
		});

		it('should strip H1 tags', () => {
			const content = '# Main Title\n## Subtitle';
			const html = renderMarkdown(content);
			expect(html).not.toContain('Main Title');
			expect(html).toContain('<h2 id="subtitle"');
		});

		it('should apply syntax highlighting', () => {
			const content = '```typescript\nconst x = 1;\n```';
			const html = renderMarkdown(content);
			expect(html).toContain('hljs language-typescript');
		});

		it('should tokenize mermaid diagrams with original source in data-mermaid-src', () => {
			const content = '```mermaid\ngraph TD;\n  A-->B;\n```';
			const html = renderMarkdown(content);
			expect(html).toContain('class="mermaid"');
			expect(html).toContain('data-mermaid-src="graph TD;\n  A-->B;\n"');
			expect(html).toContain('graph TD;\n  A-->B;');
		});

		it('should support {:target="_blank"} on markdown links with new-tab indicator', () => {
			const content = 'Read [this article](https://example.com){:target="_blank"} for more.';
			const html = renderMarkdown(content);
			expect(html).toContain(
				'<a href="https://example.com" target="_blank" rel="noopener noreferrer">this article<svg'
			);
			expect(html).toContain('aria-hidden="true"');
			expect(html).toContain('<span class="sr-only"> (opens in a new tab)</span></a>');
			expect(html).not.toContain('{:target="_blank"}');
		});

		it('should support {:target="_blank"} with inline formatting and optional title', () => {
			const content =
				'[**Example** site](https://example.com "Example Title"){: target=\'_blank\' }';
			const html = renderMarkdown(content);
			expect(html).toContain(
				'<a href="https://example.com" title="Example Title" target="_blank" rel="noopener noreferrer"><strong>Example</strong> site<svg'
			);
			expect(html).toContain('<span class="sr-only"> (opens in a new tab)</span></a>');
		});

		it('should leave regular markdown links unchanged', () => {
			const content = 'Visit [internal](/blog) page.';
			const html = renderMarkdown(content);
			expect(html).toContain('<a href="/blog">internal</a>');
			expect(html).not.toContain('target="_blank"');
		});
	});

	describe('parseMarkdown', () => {
		it('should split frontmatter and content', () => {
			const content = `---\ntitle: Test\n---\n# Content\nBody`;
			const result = parseMarkdown<{ title: string }>(content);
			expect(result.data.title).toBe('Test');
			expect(result.content).toBe('# Content\nBody');
			expect(result.html).toContain('<p>Body</p>');
		});

		it('should handle content without frontmatter', () => {
			const content = 'Only content';
			const result = parseMarkdown(content);
			expect(result.data).toEqual({});
			expect(result.content).toBe('Only content');
			expect(result.html).toContain('<p>Only content</p>');
		});
	});
});
