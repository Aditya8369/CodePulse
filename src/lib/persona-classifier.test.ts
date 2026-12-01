import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';
import { classifyDeveloperPersona } from './persona-classifier';
import { DeveloperPersonaCard } from '../components/cards/developer-persona-card';

describe('classifyDeveloperPersona & DeveloperPersonaCard (#128)', () => {
  it('classifies The Night Owl Architect when >40% of commits occur between 9 PM and 4 AM', () => {
    const res = classifyDeveloperPersona(
      {
        totalCommits: 100,
        activeDays: 20,
        currentStreakDays: 10,
        prReviewsCount: 10,
        languages: { TypeScript: 80, Python: 20 },
      },
      [
        { hourOfDay: 22, count: 30 },
        { hourOfDay: 1, count: 25 },
        { hourOfDay: 15, count: 45 },
      ],
    );
    expect(res.id).toBe('night-owl-architect');
    expect(res.emoji).toBe('🦉');
  });

  it('classifies The Dawn Shipper when >40% of commits occur between 5 AM and 10 AM', () => {
    const res = classifyDeveloperPersona(
      {
        totalCommits: 80,
        activeDays: 16,
        currentStreakDays: 12,
        prReviewsCount: 8,
        languages: { Go: 80 },
      },
      [
        { hourOfDay: 6, count: 35 },
        { hourOfDay: 8, count: 20 },
        { hourOfDay: 17, count: 45 },
      ],
    );
    expect(res.id).toBe('dawn-shipper');
    expect(res.emoji).toBe('🌅');
  });

  it('classifies The Code Guardian when PR review-to-commit ratio > 0.5', () => {
    const res = classifyDeveloperPersona(
      {
        totalCommits: 40,
        activeDays: 15,
        currentStreakDays: 7,
        prReviewsCount: 30,
        languages: { TypeScript: 40 },
      },
      [{ hourOfDay: 13, count: 20 }],
    );
    expect(res.id).toBe('code-guardian');
    expect(res.emoji).toBe('🛡️');
  });

  it('classifies The 10x Shipper when >10 commits/day and streak > 30 days', () => {
    const res = classifyDeveloperPersona(
      {
        totalCommits: 400,
        activeDays: 32,
        currentStreakDays: 35,
        prReviewsCount: 5,
        languages: { Python: 400 },
      },
      [{ hourOfDay: 16, count: 50 }],
    );
    expect(res.id).toBe('tenx-shipper');
    expect(res.emoji).toBe('⚡');
  });

  it('classifies The Polyglot Artisan across 5+ languages with no language >40% and renders card markup', () => {
    const res = classifyDeveloperPersona(
      {
        totalCommits: 100,
        activeDays: 25,
        currentStreakDays: 14,
        prReviewsCount: 10,
        languages: {
          TypeScript: 20,
          Python: 20,
          Go: 20,
          Java: 20,
          'C++': 20,
        },
      },
      [{ hourOfDay: 19, count: 40 }],
    );
    expect(res.id).toBe('polyglot-artisan');
    expect(res.emoji).toBe('🌐');

    const html = renderToStaticMarkup(
      React.createElement(DeveloperPersonaCard, { persona: res, username: 'Itssonia7' }),
    );
    expect(html).toContain('The Polyglot Artisan');
    expect(html).toContain('Rare');
  });
});
