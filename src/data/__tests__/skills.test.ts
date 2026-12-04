import { describe, expect, it } from 'vitest';

import skillGroups from '../experience/skills';

describe('skills data', () => {
  it('has named groups, each with skills', () => {
    expect(skillGroups.length).toBeGreaterThan(0);
    for (const group of skillGroups) {
      expect(group.name).toBeTruthy();
      expect(group.skills.length, group.name).toBeGreaterThan(0);
    }
  });

  it('lists each skill once across the groups', () => {
    const all = skillGroups.flatMap((group) => group.skills);
    expect(new Set(all).size).toBe(all.length);
  });
});
