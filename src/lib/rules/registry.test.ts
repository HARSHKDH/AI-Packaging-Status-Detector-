import { RULE_CLAUSES, TOTAL_RULE_WEIGHT, RULE_CLAUSE_BY_CODE } from '@/lib/rules/registry';

describe('Rule registry integrity', () => {
  test('RULE_CLAUSES should be a non‑empty array', () => {
    expect(Array.isArray(RULE_CLAUSES)).toBe(true);
    expect(RULE_CLAUSES.length).toBeGreaterThan(0);
  });

  test('TOTAL_RULE_WEIGHT should equal the sum of clause weights', () => {
    const sum = RULE_CLAUSES.reduce((acc, clause) => {
      // Each clause is expected to have a numeric `weight` property.
      // If a clause lacks a weight, treat it as 0 to avoid NaN.
      const weight = typeof (clause as any).weight === 'number' ? (clause as any).weight : 0;
      return acc + weight;
    }, 0);
    expect(TOTAL_RULE_WEIGHT).toBe(sum);
  });

  test('RULE_CLAUSE_BY_CODE should map every clause code to its clause object', () => {
    for (const clause of RULE_CLAUSES) {
      // Each clause is expected to have a unique `code` identifier.
      const code = (clause as any).code;
      expect(code).toBeDefined();
      expect(RULE_CLAUSE_BY_CODE[code]).toBe(clause);
    }
  });
});
