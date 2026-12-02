'use strict';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { scoreAccount } = require('../src/score');

const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'config', 'scoring.json'), 'utf8'));
const now = new Date('2026-12-02T09:00:00Z');
const acct = (over = {}) => ({ account: 'X', fit: 'A', suppressed: false, ...over });
const touch = (type, daysAgo, over = {}) => ({
  account: 'X',
  person: 'p1',
  channel: 'linkedin',
  type,
  timestamp: new Date(now.getTime() - daysAgo * 86400000).toISOString(),
  ...over,
});

test('a touch loses half its value after one half-life', () => {
  const r = scoreAccount(acct(), [touch('comment', config.halfLifeDays)], config, now);
  assert.strictEqual(r.score, 1.5);
});

test('per-person daily cap stops one fan inflating the score', () => {
  const many = Array.from({ length: 6 }, () => touch('comment', 0));
  const r = scoreAccount(acct(), many, config, now);
  assert.strictEqual(r.score, config.perPersonDailyCap);
});

test('hand-raiser goes to act_now regardless of score or fit', () => {
  const r = scoreAccount(acct({ fit: 'C' }), [touch('demo_request', 1, { channel: 'website' })], config, now);
  assert.strictEqual(r.lane, 'act_now');
  assert.strictEqual(r.handRaiser, true);
});

test('suppressed accounts never reach act_now, even with a hand-raiser', () => {
  const r = scoreAccount(acct({ suppressed: true }), [touch('demo_request', 1, { channel: 'website' })], config, now);
  assert.strictEqual(r.lane, 'suppressed');
});

test('B-fit with a high score goes to relationship, not act_now', () => {
  const touches = [
    touch('service_page_view', 1, { channel: 'website' }),
    touch('case_study_view', 1, { channel: 'website', person: 'p2' }),
    touch('email_click', 1, { channel: 'email', person: 'p2' }),
    touch('comment', 1, { person: 'p3' }),
  ];
  const r = scoreAccount(acct({ fit: 'B' }), touches, config, now);
  assert.ok(r.score >= config.hotThreshold);
  assert.strictEqual(r.lane, 'relationship');
});

test('a lone comment from an A-fit account lands in relationship', () => {
  const r = scoreAccount(acct(), [touch('comment', 2)], config, now);
  assert.strictEqual(r.lane, 'relationship');
});

test('only a reaction means keep_in_view', () => {
  const r = scoreAccount(acct(), [touch('reaction', 5)], config, now);
  assert.strictEqual(r.lane, 'keep_in_view');
});

test('touches outside the window and unknown types are ignored', () => {
  const r = scoreAccount(acct(), [touch('comment', 90), touch('mystery_event', 1)], config, now);
  assert.strictEqual(r.lane, 'none');
  assert.deepStrictEqual(r.ignoredTypes, ['mystery_event']);
});

test('multi-channel and multi-person bonuses apply', () => {
  const touches = [
    touch('reaction', 0),
    touch('email_click', 0, { channel: 'email', person: 'p2' }),
    touch('blog_view', 0, { channel: 'website', person: 'p2' }),
  ];
  const r = scoreAccount(acct(), touches, config, now);
  assert.ok(r.reasons.some((x) => x.includes('multi-channel')));
  assert.ok(r.reasons.some((x) => x.includes('multi-person')));
});

test('score never goes below zero', () => {
  const r = scoreAccount(acct(), [touch('unsubscribe', 0, { channel: 'email' })], config, now);
  assert.strictEqual(r.score, 0);
});
