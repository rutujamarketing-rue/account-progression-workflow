'use strict';

const STAGES = ['target', 'aware', 'engaged', 'intent', 'conversation'];
const DAY_MS = 24 * 60 * 60 * 1000;

function stageRank(stage) {
  return STAGES.indexOf(stage);
}

function dayKey(date) {
  return date.toISOString().slice(0, 10);
}

/**
 * Score one account from its touches.
 *
 * account: { account, fit: 'A'|'B'|'C', suppressed: boolean }
 * touches: [{ account, person, channel, type, timestamp }]
 * config:  see config/scoring.json
 * now:     Date used as "today" (injectable so results are reproducible)
 */
function scoreAccount(account, touches, config, now = new Date()) {
  const windowStart = new Date(now.getTime() - config.windowDays * DAY_MS);
  const ignored = [];

  const relevant = [];
  for (const t of touches) {
    const ts = new Date(t.timestamp);
    if (Number.isNaN(ts.getTime()) || ts > now || ts < windowStart) continue;
    const def = config.touches[t.type];
    if (!def) {
      ignored.push(t.type);
      continue;
    }
    relevant.push({ ...t, ts, def });
  }

  // Cap positive points per person per day so one fan cannot inflate the score.
  const groups = new Map();
  for (const t of relevant) {
    if (t.def.weight <= 0) continue;
    const key = `${t.person}|${dayKey(t.ts)}`;
    groups.set(key, (groups.get(key) || 0) + t.def.weight);
  }

  let score = 0;
  for (const t of relevant) {
    const ageDays = (now.getTime() - t.ts.getTime()) / DAY_MS;
    const decay = Math.pow(0.5, ageDays / config.halfLifeDays);
    let weight = t.def.weight;
    if (weight > 0) {
      const total = groups.get(`${t.person}|${dayKey(t.ts)}`);
      if (total > config.perPersonDailyCap) weight *= config.perPersonDailyCap / total;
    }
    score += weight * decay;
  }

  const positive = relevant.filter((t) => t.def.weight > 0);
  const channels = new Set(positive.map((t) => t.channel));
  const people = new Set(positive.map((t) => t.person));
  const reasons = [];

  if (channels.size >= config.bonuses.multiChannel.minChannels) {
    score += config.bonuses.multiChannel.points;
    reasons.push(`multi-channel bonus (${channels.size} channels)`);
  }
  if (people.size >= config.bonuses.multiPerson.minPeople) {
    score += config.bonuses.multiPerson.points;
    reasons.push(`multi-person bonus (${people.size} people)`);
  }
  score = Math.max(0, Math.round(score * 10) / 10);

  let stage = 'target';
  for (const t of relevant) {
    if (t.def.stage && stageRank(t.def.stage) > stageRank(stage)) stage = t.def.stage;
  }

  const handRaiserStart = new Date(now.getTime() - config.handRaiserWindowDays * DAY_MS);
  const handRaiser = relevant.some((t) => t.def.handRaiser && t.ts >= handRaiserStart);

  const lane = assignLane(account, { score, stage, handRaiser, hasTouches: relevant.length > 0 }, config, reasons);

  return {
    account: account.account,
    fit: account.fit,
    score,
    stage,
    lane,
    handRaiser,
    channels: [...channels],
    people: people.size,
    reasons,
    ignoredTypes: [...new Set(ignored)],
  };
}

function assignLane(account, s, config, reasons) {
  if (account.suppressed) {
    reasons.push('suppressed (competitor, partner, employee or do-not-contact)');
    return 'suppressed';
  }
  if (s.handRaiser) {
    reasons.push('hand-raiser overrides score');
    return 'act_now';
  }
  if (!s.hasTouches) return 'none';
  if (account.fit === 'A' && s.score >= config.hotThreshold) {
    reasons.push(`A-fit and score >= ${config.hotThreshold}`);
    return 'act_now';
  }
  if (account.fit === 'C') return 'none';
  if (stageRank(s.stage) >= stageRank('engaged')) {
    reasons.push('real signal below hot threshold');
    return 'relationship';
  }
  reasons.push('only light signals so far');
  return 'keep_in_view';
}

module.exports = { scoreAccount, STAGES };
