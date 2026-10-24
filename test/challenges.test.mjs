import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { isPangram, balanceStatements } = createRequire(import.meta.url)('../assets/js/challenges.js');

test('isPangram', () => {
  assert.equal(isPangram('The quick brown fox jumps over the lazy dog'), true);
  assert.equal(isPangram('THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG!'), true);
  assert.equal(isPangram('The quick brown fox jumps over\nthe lazy dog'), true); // was wrong with the old regex
  assert.equal(isPangram('Hello world'), false);
  assert.equal(isPangram(''), false);
});

test('balanceStatements totals buys and sells', () => {
  assert.equal(
    balanceStatements('GOOG 300 542.0 B, AAPL 50 145.0 B, CSCO 250.0 29 B, GOOG 200 580.0 S'),
    'Buy: 169850 Sell: 116000; Badly formed 1: CSCO 250.0 29 B ;',
  );
});

test('balanceStatements rounds and omits the badly-formed section when there are none', () => {
  assert.equal(balanceStatements('ZNGA 1300 2.66 B, CLH15.NYM 50 56.32 B, OWW 1000 11.623 B, OGG 20 580.1 B'), 'Buy: 29499 Sell: 0');
});

test('balanceStatements reports orders with missing fields instead of failing', () => {
  assert.equal(balanceStatements('GOOG 300 B, AAPL 50 145.0 S'), 'Buy: 0 Sell: 7250; Badly formed 1: GOOG 300 B ;');
});
