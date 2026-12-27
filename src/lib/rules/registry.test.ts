import assert from 'node:assert/strict';
import { test } from 'node:test';
import { RULE_CLAUSES, TOTAL_RULE_WEIGHT, RULE_CLAUSE_BY_CODE } from './registry';

test('rule registry contains clauses', () => {
  assert.ok(RULE_CLAUSES.length > 0);
});

test('total rule weight equals the sum of clause weights', () => {
  assert.equal(TOTAL_RULE_WEIGHT, RULE_CLAUSES.reduce((sum, clause) => sum + clause.weight, 0));
});

test('every rule code is unique and maps to the original clause', () => {
  assert.equal(new Set(RULE_CLAUSES.map(clause => clause.code)).size, RULE_CLAUSES.length);
  for (const clause of RULE_CLAUSES) assert.equal(RULE_CLAUSE_BY_CODE[clause.code], clause);
});
