'use strict';

const fs = require('fs');
const path = require('path');
const { scoreAccount } = require('./score');

const root = path.join(__dirname, '..');
const config = JSON.parse(fs.readFileSync(path.join(root, 'config', 'scoring.json'), 'utf8'));

function readCsv(file) {
  const [header, ...rows] = fs.readFileSync(file, 'utf8').trim().split(/\r?\n/);
  const cols = header.split(',');
  return rows.map((r) => Object.fromEntries(r.split(',').map((v, i) => [cols[i], v])));
}

const accounts = readCsv(path.join(root, 'data', 'sample_accounts.csv')).map((a) => ({
  ...a,
  suppressed: a.suppressed === 'true',
}));
const touches = readCsv(path.join(root, 'data', 'sample_touches.csv'));
const now = new Date(process.env.DEMO_NOW || '2026-12-02T09:00:00Z');

const order = { act_now: 0, relationship: 1, keep_in_view: 2, none: 3, suppressed: 4 };
const results = accounts
  .map((a) =>
    scoreAccount(
      a,
      touches.filter((t) => t.account === a.account),
      config,
      now
    )
  )
  .sort((x, y) => order[x.lane] - order[y.lane] || y.score - x.score);

console.log(`Scored as of ${now.toISOString().slice(0, 10)}\n`);
console.log(['Account'.padEnd(10), 'Fit', 'Lane'.padEnd(13), 'Stage'.padEnd(13), 'Score'.padStart(5), 'Why'].join('  '));
for (const r of results) {
  console.log(
    [r.account.padEnd(10), r.fit.padEnd(3), r.lane.padEnd(13), r.stage.padEnd(13), String(r.score).padStart(5), r.reasons.join('; ')].join('  ')
  );
}
