import { describe, it, expect } from 'vitest';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import matter from 'gray-matter';
import { getAllPosts, parseMarkdownFile, selectedPerspectives } from '../utils';

import blogSchema from '../blog-schema.json';

const ajv = new Ajv();
addFormats(ajv);
const validate = ajv.compile(blogSchema);

// Load all blog MD files
const blogModules = import.meta.glob('../posts/*.md', {
	query: '?raw',
	import: 'default',
	eager: true
}) as Record<string, string>;

describe('Blog Markdown Validation', () => {
	Object.entries(blogModules).forEach(([filePath, content]) => {
		it(`validates ${filePath}`, () => {
			const { data: frontmatter } = matter(content);
			const valid = validate(frontmatter);
			if (!valid) {
				console.error('Validation errors:', validate.errors);
			}
			expect(valid).toBe(true);
		});
	});
});

describe('Blog Ordering', () => {
	it('orders posts by date descending (newest first)', () => {
		const posts = getAllPosts();
		expect(posts.length).toBeGreaterThan(0);

		// Verify posts are sorted by date descending
		for (let i = 0; i < posts.length - 1; i++) {
			const currentDate = new Date(posts[i].date).getTime();
			const nextDate = new Date(posts[i + 1].date).getTime();
			expect(currentDate).toBeGreaterThanOrEqual(nextDate);
		}
	});
});

describe('Selected Perspectives', () => {
	it('ranks featured posts, preserves ties and leaves archive order alone', () => {
		const post = (slug: string, rank = '') =>
			parseMarkdownFile(`---\ntitle: '${slug}'\n${rank}\n---\nBody`, slug);
		const posts = [
			post('newer', 'featured: 2'),
			post('archive'),
			post('first', 'featured: 1'),
			post('older', 'featured: 2')
		];
		expect(selectedPerspectives(posts).map((p) => p.slug)).toEqual(['first', 'newer', 'older']);
		expect(posts[0].slug).toBe('newer');
	});

	it.each([0, -1, 1.5, '1', true])('rejects invalid rank %s', (featured) => {
		const valid = {
			title: 'Post',
			date: '2026-01-01',
			excerpt: '',
			tags: [],
			aiContributions: 'none'
		};
		expect(validate(valid)).toBe(true);
		expect(validate({ ...valid, featured })).toBe(false);
	});
});
