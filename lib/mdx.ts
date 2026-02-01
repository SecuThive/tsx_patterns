import path from 'node:path';
import { promises as fs } from 'node:fs';

import matter from 'gray-matter';
import { cache } from 'react';

export type MdxDocument = {
  slug: string;
  frontmatter: Record<string, unknown>;
  content: string;
};

const contentRoot = path.join(process.cwd(), 'content');

export const loadMdxDocument = cache(async (relativePath: string): Promise<MdxDocument> => {
  const absolute = path.join(contentRoot, relativePath);
  const file = await fs.readFile(absolute, 'utf8');
  const { data, content } = matter(file);

  return {
    slug: relativePath.replace(/\.mdx?$/, ''),
    frontmatter: data,
    content: content.trim(),
  };
});

export async function listMdxDocuments(subdirectory: string) {
  const directory = path.join(contentRoot, subdirectory);
  try {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
      .map((entry) => `${subdirectory}/${entry.name}`);
  } catch (error) {
    console.warn(`[mdx] Directory not found: ${directory}`);
    return [];
  }
}
