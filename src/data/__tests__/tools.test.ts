import { describe, expect, it } from 'vitest';

import { categories, tools } from '../experience/tools';

describe('tools data', () => {
  it('exports an array of tools', () => {
    expect(Array.isArray(tools)).toBe(true);
    expect(tools.length).toBeGreaterThan(0);
  });

  it('each tool has required properties', () => {
    for (const tool of tools) {
      expect(tool).toHaveProperty('title');
      expect(tool).toHaveProperty('competency');
      expect(tool).toHaveProperty('category');

      expect(typeof tool.title).toBe('string');
      expect(typeof tool.competency).toBe('number');
      expect(Array.isArray(tool.category)).toBe(true);
    }
  });

  it('competency values are between 1 and 5', () => {
    for (const tool of tools) {
      expect(tool.competency).toBeGreaterThanOrEqual(1);
      expect(tool.competency).toBeLessThanOrEqual(5);
    }
  });

  it('each tool has at least one category', () => {
    for (const tool of tools) {
      expect(tool.category.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('tool categories reference valid category names', () => {
    const categoryNames = categories.map((c) => c.name);

    for (const tool of tools) {
      for (const cat of tool.category) {
        expect(categoryNames).toContain(cat);
      }
    }
  });

  // Data quality: categories should be sorted for consistent UI display
  it('tool categories are sorted alphabetically for UI consistency', () => {
    for (const tool of tools) {
      const sorted = [...tool.category].sort();
      expect(tool.category).toEqual(sorted);
    }
  });
});

describe('categories data', () => {
  it('exports an array of categories', () => {
    expect(Array.isArray(categories)).toBe(true);
    expect(categories.length).toBeGreaterThan(0);
  });

  it('each category has required properties', () => {
    for (const category of categories) {
      expect(category).toHaveProperty('name');
      expect(category).toHaveProperty('color');

      expect(typeof category.name).toBe('string');
      expect(typeof category.color).toBe('string');
    }
  });

  it('category colors are valid hex colors', () => {
    const hexColorRegex = /^#[0-9a-fA-F]{6}$/;

    for (const category of categories) {
      expect(category.color).toMatch(hexColorRegex);
    }
  });

  // Data quality: categories are sorted, the order the groups show in
  it('categories are sorted alphabetically by name', () => {
    const names = categories.map((c) => c.name);
    const sorted = [...names].sort();

    expect(names).toEqual(sorted);
  });

  it('all tool categories are represented', () => {
    const usedCategories = new Set(tools.flatMap((s) => s.category));
    const availableCategories = new Set(categories.map((c) => c.name));

    for (const used of usedCategories) {
      expect(availableCategories.has(used)).toBe(true);
    }
  });

  it('has unique category names', () => {
    const names = categories.map((c) => c.name);
    const uniqueNames = new Set(names);

    expect(uniqueNames.size).toBe(names.length);
  });
});
