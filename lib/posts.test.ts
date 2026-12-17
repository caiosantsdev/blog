import { describe, it, expect } from 'vitest';
import { getAllPosts, getPostBySlug, getPostSlugs } from '@/lib/posts';

describe('lib/posts', () => {
  it('returns slugs for existing posts', () => {
    const slugs = getPostSlugs();
    expect(slugs).toContain('primeiro-post');
    expect(slugs).toContain('segundo-post');
  });

  it('gets post by slug with correct meta', () => {
    const { meta, content } = getPostBySlug('primeiro-post');
    expect(meta.slug).toBe('primeiro-post');
    expect(meta.title).toBe('Primeiro Post: Por que TypeScript?');
    expect(meta.date).toBe('2024-01-15');
    expect(meta.tags).toContain('TypeScript');
    expect(content).toContain('TypeScript');
  });

  it('returns all posts sorted by date desc', () => {
    const posts = getAllPosts();
    expect(posts.length).toBeGreaterThanOrEqual(2);
    expect(posts[0].date >= posts[1].date).toBe(true);
  });
});
