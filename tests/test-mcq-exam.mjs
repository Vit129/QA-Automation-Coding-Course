// Tests for the Security+ MCQ exam mode: the pure logic (exam/mcq-logic.js) and the
// question bank (exam/security-plus-mcq.js). A wrong answer key is worse than no question,
// so the bank is checked structurally here and sample-checked by hand in review.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const read = (rel) => fs.readFileSync(path.join(__dirname, '..', rel), 'utf8');

const sandbox = { console };
sandbox.window = sandbox;
vm.createContext(sandbox);
vm.runInContext(read('exam/mcq-logic.js'), sandbox);
vm.runInContext(read('exam/security-plus-mcq.js'), sandbox);
vm.runInContext(read('exam/istqb-ctsec-mcq.js'), sandbox);
vm.runInContext(read('exam/istqb-ctsta-mcq.js'), sandbox);
vm.runInContext(read('exam/istqb-ctste-mcq.js'), sandbox);

const L = sandbox.McqLogic;
const secPlusBank = sandbox.MCQ_BANKS['security-plus'];
const bank = secPlusBank.questions;
const ctsecBank = sandbox.MCQ_BANKS['istqb-ctsec'];
const ctstaBank = sandbox.MCQ_BANKS['istqb-ctsta'];
const ctsteBank = sandbox.MCQ_BANKS['istqb-ctste'];

// Deterministic PRNG so sampling tests do not flake.
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Values built inside the vm context have a different Object/Array prototype, which
// deepStrictEqual rejects, so structural comparisons go through JSON.
const same = (actual, expected, msg) => assert.strictEqual(JSON.stringify(actual), JSON.stringify(expected), msg);

console.log('🧪 Running Security+ & CT-SEC MCQ exam tests...');

// 1. Both shipped banks are well-formed and cover every domain/chapter.
{
  const problems = L.validateBank(secPlusBank);
  assert.strictEqual(problems.length, 0, 'security-plus bank has structural problems:\n' + problems.join('\n'));
  assert.ok(bank.length >= 270, `expected at least 270 questions, got ${bank.length}`);
  for (const d of [1, 2, 3, 4, 5]) {
    const n = bank.filter((q) => q.domain === d).length;
    assert.ok(n >= 7, `domain ${d} has only ${n} questions`);
  }
  assert.ok(bank.some((q) => q.type === 'multi'), 'bank should include "choose N" questions');
  console.log(`✓ Test 1a: security-plus bank is well-formed (${bank.length} questions, all 5 domains)`);

  const ctProblems = L.validateBank(ctsecBank);
  assert.strictEqual(ctProblems.length, 0, 'istqb-ctsec bank has structural problems:\n' + ctProblems.join('\n'));
  assert.strictEqual(ctsecBank.questions.length, 135, `expected 135 CT-SEC questions, got ${ctsecBank.questions.length}`);
  assert.ok(ctsecBank.questions.every((q) => q.type === 'single' && q.choices.length === 4), 'CT-SEC items must all be 4-choice single');
  const expectedCounts = { 1: 12, 2: 18, 3: 18, 4: 24, 5: 24, 6: 15, 7: 9, 8: 9, 9: 6 };
  for (const [ch, expected] of Object.entries(expectedCounts)) {
    const n = ctsecBank.questions.filter((q) => q.domain === Number(ch)).length;
    assert.strictEqual(n, expected, `CT-SEC chapter ${ch}: expected ${expected} questions, got ${n}`);
  }
  console.log(`✓ Test 1b: istqb-ctsec bank is well-formed (${ctsecBank.questions.length} questions, all 9 chapters)`);

  const istqbSpecs = [
    {
      bank: ctstaBank,
      id: 'istqb-ctsta',
      total: 120,
      examSize: 40,
      single: 99,
      multi: 21,
      minutes: 90,
      chapters: { 1: 18, 2: 18, 3: 30, 4: 18, 5: 21, 6: 15 },
    },
    {
      bank: ctsteBank,
      id: 'istqb-ctste',
      total: 120,
      examSize: 40,
      single: 90,
      multi: 30,
      minutes: 75,
      chapters: { 1: 18, 2: 21, 3: 15, 4: 12, 5: 12, 6: 12, 7: 12, 8: 9, 9: 9 },
    },
  ];
  for (const spec of istqbSpecs) {
    const probs = L.validateBank(spec.bank);
    assert.strictEqual(probs.length, 0, `${spec.id} bank has structural problems:\n` + probs.join('\n'));
    assert.strictEqual(spec.bank.questions.length, spec.total, `${spec.id} total count`);
    assert.strictEqual(spec.bank.defaultCount, spec.examSize, `${spec.id} defaultCount`);
    assert.strictEqual(spec.bank.defaultMinutes, spec.minutes, `${spec.id} defaultMinutes`);
    const singles = spec.bank.questions.filter((q) => q.type === 'single');
    const multis = spec.bank.questions.filter((q) => q.type === 'multi');
    assert.strictEqual(singles.length, spec.single, `${spec.id} single count`);
    assert.strictEqual(multis.length, spec.multi, `${spec.id} multi count`);
    assert.ok(singles.every((q) => q.choices.length === 4), `${spec.id} single items must have 4 choices`);
    assert.ok(multis.every((q) => q.choices.length === 5 && q.answer.length === 2), `${spec.id} multi items must have 5 choices and 2 answers`);
    for (const [ch, expected] of Object.entries(spec.chapters)) {
      const n = spec.bank.questions.filter((q) => q.domain === Number(ch)).length;
      assert.strictEqual(n, expected, `${spec.id} chapter ${ch}: expected ${expected} questions, got ${n}`);
    }
    console.log(`✓ Test 1c (${spec.id}): well-formed (${spec.total} questions: ${spec.single} single, ${spec.multi} multi)`);
  }
}

// 2. validateBank actually catches the mistakes it claims to.
{
  const good = { id: 'x1', domain: 2, objective: '2.1', type: 'single', stem: 'q', choices: ['a', 'b', 'c', 'd'], answer: [0], explanation: 'e' };
  const withAll = (extra) => [good, { ...good, id: 'x2', domain: 1, objective: '1.1' }, { ...good, id: 'x3', domain: 3, objective: '3.1' },
    { ...good, id: 'x4', domain: 4, objective: '4.1' }, { ...good, id: 'x5', domain: 5, objective: '5.1' }].concat(extra ? [extra] : []);
  assert.strictEqual(L.validateBank(withAll()).length, 0, 'control bank must be valid');

  const cases = [
    ['answer index out of range', { ...good, id: 'b1', answer: [4] }],
    ['duplicate id', { ...good, id: 'x1' }],
    ['single with two answers', { ...good, id: 'b3', answer: [0, 1] }],
    ['multi with one answer', { ...good, id: 'b4', type: 'multi', stem: 'เลือก 2 ข้อ', answer: [0] }],
    ['multi stem without count', { ...good, id: 'b5', type: 'multi', stem: 'pick some', answer: [0, 1] }],
    ['empty explanation', { ...good, id: 'b6', explanation: ' ' }],
    ['objective in wrong domain', { ...good, id: 'b7', objective: '4.2' }],
    ['duplicate choice text', { ...good, id: 'b8', choices: ['a', 'a', 'c', 'd'] }],
    ['too few choices', { ...good, id: 'b9', choices: ['a', 'b'], answer: [0] }],
  ];
  for (const [label, bad] of cases) {
    assert.ok(L.validateBank(withAll(bad)).length > 0, `validateBank should flag: ${label}`);
  }
  assert.ok(L.validateBank([good]).some((p) => p.includes('domain 1')), 'a bank missing a domain must be flagged');
  console.log('✓ Test 2: validateBank flags malformed questions');
}

// 3. Domain allocation follows the SY0-701 weights and respects caps.
{
  const plenty = { 1: 50, 2: 50, 3: 50, 4: 50, 5: 50 };
  const a90 = L.allocateByDomain(90, plenty);
  // 12/22/18/28/20 of 90 = 10.8 / 19.8 / 16.2 / 25.2 / 18.0 -> floors 10/19/16/25/18, the two
  // leftover seats go to the largest fractions (domains 1 and 2).
  same(a90, { 1: 11, 2: 20, 3: 16, 4: 25, 5: 18 });
  assert.strictEqual(Object.values(a90).reduce((s, n) => s + n, 0), 90, 'allocation must sum to the requested count');

  const a20 = L.allocateByDomain(20, plenty);
  assert.strictEqual(Object.values(a20).reduce((s, n) => s + n, 0), 20);

  // A domain with too few questions is capped and the shortfall moves to the others.
  const capped = L.allocateByDomain(20, { 1: 1, 2: 50, 3: 50, 4: 50, 5: 50 });
  assert.strictEqual(capped[1], 1);
  assert.strictEqual(Object.values(capped).reduce((s, n) => s + n, 0), 20, 'shortfall must be refilled');

  // Asking for more than the bank holds returns everything, never more.
  const tiny = { 1: 1, 2: 2, 3: 1, 4: 2, 5: 1 };
  const all = L.allocateByDomain(100, tiny);
  same(all, tiny);
  console.log('✓ Test 3: allocation is weighted, capped, and always sums correctly');
}

// 4. buildMcqExam draws unique questions with valid choice permutations.
{
  for (const count of [1, 10, 30, bank.length, bank.length + 25]) {
    const exam = L.buildMcqExam(bank, count, seeded(count));
    assert.strictEqual(exam.length, Math.min(count, bank.length), `count ${count}`);
    const ids = exam.map((e) => e.question.id);
    assert.strictEqual(new Set(ids).size, ids.length, 'a question must not appear twice');
    for (const e of exam) {
      const sorted = e.order.slice().sort((x, y) => x - y);
      same(sorted, e.question.choices.map((_, i) => i), 'order must be a permutation of the choices');
    }
  }
  // Same seed -> same exam; different seed -> different order (the shuffle really happens).
  const a = L.buildMcqExam(bank, 20, seeded(7)).map((e) => e.question.id).join(',');
  const b = L.buildMcqExam(bank, 20, seeded(7)).map((e) => e.question.id).join(',');
  const c = L.buildMcqExam(bank, 20, seeded(8)).map((e) => e.question.id).join(',');
  assert.strictEqual(a, b);
  assert.notStrictEqual(a, c);
  console.log('✓ Test 4: exams are unique, shuffled, and reproducible with a seed');
}

// 5. Grading is exact-set; no partial credit on "choose N".
{
  const single = { type: 'single', answer: [2] };
  assert.strictEqual(L.gradeMcq(single, [2]), true);
  assert.strictEqual(L.gradeMcq(single, [1]), false);
  assert.strictEqual(L.gradeMcq(single, []), false);
  assert.strictEqual(L.gradeMcq(single, undefined), false);

  const multi = { type: 'multi', answer: [0, 3] };
  assert.strictEqual(L.gradeMcq(multi, [3, 0]), true, 'order of selection must not matter');
  assert.strictEqual(L.gradeMcq(multi, [0]), false, 'one of two is wrong');
  assert.strictEqual(L.gradeMcq(multi, [0, 1, 3]), false, 'an extra choice is wrong');
  assert.strictEqual(L.gradeMcq(multi, [0, 1]), false);
  assert.strictEqual(L.gradeMcq(multi, [0, 0, 3]), true, 'duplicate clicks collapse to a set');
  console.log('✓ Test 5: grading is exact-set');
}

// 6. CT-SEC exam allocation follows its own 9-chapter weights.
{
  const plenty = { 1: 20, 2: 20, 3: 20, 4: 20, 5: 20, 6: 20, 7: 20, 8: 20, 9: 20 };
  const a45 = L.allocateByDomain(45, plenty, ctsecBank.domains);
  same(a45, { 1: 4, 2: 6, 3: 6, 4: 8, 5: 8, 6: 5, 7: 3, 8: 3, 9: 2 });

  const a15 = L.allocateByDomain(15, plenty, ctsecBank.domains);
  assert.strictEqual(Object.values(a15).reduce((s, n) => s + n, 0), 15);
  assert.ok(a15[4] > a15[9], 'heavier CT-SEC chapter 4 must get more questions than chapter 9');

  const exam45 = L.buildMcqExam(ctsecBank, 45, seeded(42));
  assert.strictEqual(exam45.length, 45);
  for (let ch = 1; ch <= 9; ch++) {
    const count = exam45.filter((e) => e.question.domain === ch).length;
    assert.strictEqual(count, a45[ch], `built CT-SEC exam chapter ${ch} count mismatch`);
  }
  console.log('✓ Test 6: CT-SEC allocation and exam building follow its 9-chapter weights');
}

// 7. CT-STA and CT-STE allocation and exam building follow their own chapter weights.
{
  const staPlenty = { 1: 20, 2: 20, 3: 20, 4: 20, 5: 20, 6: 20 };
  const sta40 = L.allocateByDomain(40, staPlenty, ctstaBank.domains);
  same(sta40, { 1: 6, 2: 6, 3: 10, 4: 6, 5: 7, 6: 5 });
  const staExam = L.buildMcqExam(ctstaBank, 40, seeded(43));
  assert.strictEqual(staExam.length, 40);
  for (let ch = 1; ch <= 6; ch++) {
    const count = staExam.filter((e) => e.question.domain === ch).length;
    assert.strictEqual(count, sta40[ch], `built CT-STA exam chapter ${ch} count mismatch`);
  }

  const stePlenty = { 1: 20, 2: 20, 3: 20, 4: 20, 5: 20, 6: 20, 7: 20, 8: 20, 9: 20 };
  const ste40 = L.allocateByDomain(40, stePlenty, ctsteBank.domains);
  same(ste40, { 1: 6, 2: 7, 3: 5, 4: 4, 5: 4, 6: 4, 7: 4, 8: 3, 9: 3 });
  const steExam = L.buildMcqExam(ctsteBank, 40, seeded(44));
  assert.strictEqual(steExam.length, 40);
  for (let ch = 1; ch <= 9; ch++) {
    const count = steExam.filter((e) => e.question.domain === ch).length;
    assert.strictEqual(count, ste40[ch], `built CT-STE exam chapter ${ch} count mismatch`);
  }
  console.log('✓ Test 7: CT-STA and CT-STE allocation and exam building follow their chapter weights');
}

// 8. Answer-length giveaway guard: per bank (Security+ and ISTQB), correct choice is strictly longest in <= 40% of single-answer questions.
{
  for (const istqbBank of [secPlusBank, ctsecBank, ctstaBank, ctsteBank]) {
    const singles = istqbBank.questions.filter((q) => q.type === 'single');
    let strictlyLongest = 0;
    for (const q of singles) {
      const ansLen = q.choices[q.answer[0]].length;
      const maxOther = Math.max(...q.choices.filter((_, i) => i !== q.answer[0]).map((c) => c.length));
      if (ansLen > maxOther) strictlyLongest++;
    }
    const ratio = strictlyLongest / singles.length;
    assert.ok(
      ratio <= 0.4,
      `${istqbBank.id}: correct choice is strictly longest in ${strictlyLongest}/${singles.length} (${(ratio * 100).toFixed(1)}%), must be <= 40%`
    );
    console.log(`✓ Test 8 (${istqbBank.id}): strictly-longest rate ${strictlyLongest}/${singles.length} (${(ratio * 100).toFixed(1)}%) <= 40%`);
  }
}

// 9. Syllabus alignment: every CT-STA / CT-STE item cites a real learning objective, and its
// "(Kn)" tag does not exceed that objective's K-level. Source: ISTQB CT-STA syllabus v1.0 (2026-10-30)
// and CT-STE syllabus v1.0.1 (2025-01-31).
{
  const syllabusK = {
    'istqb-ctsta': 'STA 1.1.1:2 1.1.2:2 1.1.3:3 1.2.1:2 2.1.1:2 2.1.2:3 2.2.1:2 2.2.2:2 3.1.1:2 3.1.2:4 3.2.1:3 3.2.2:3 3.3.1:3 4.1.1:2 4.1.2:3 4.2.1:3 5.1.1:2 5.1.2:3 5.2.1:2 5.2.2:3 6.1.1:2 6.1.2:2 6.2.1:4',
    'istqb-ctste': 'STE 1.1.1:2 1.1.2:2 1.2.1:2 1.3.1:2 1.3.2:3 1.4.1:2 2.1.1:2 2.1.2:2 2.2.1:3 2.2.2:2 2.2.3:2 2.2.4:2 2.2.5:2 3.1.1:2 3.1.2:2 3.2.1:2 3.2.2:2 3.2.3:3 4.1.1:3 4.2.1:3 4.3.1:2 4.3.2:3 5.1.1:3 5.2.1:3 5.3.1:4 6.1.1:2 6.1.2:4 6.2.1:3 6.2.2:2 7.1.1:2 7.2.1:2 7.3.1:3 7.3.2:2 8.1.1:2 8.2.1:3 8.3.1:3 9.1.1:3 9.2.1:2 9.2.2:2',
  };
  for (const syllabusBank of [ctstaBank, ctsteBank]) {
    const [prefix, ...pairs] = syllabusK[syllabusBank.id].split(' ');
    const loK = Object.fromEntries(pairs.map((p) => { const [lo, k] = p.split(':'); return [`${prefix}-${lo}`, Number(k)]; }));
    for (const q of syllabusBank.questions) {
      assert.ok(q.objective in loK, `${q.id}: ${q.objective} is not a learning objective in the syllabus`);
      const tag = q.explanation.match(/\(K(\d)\)/);
      assert.ok(tag, `${q.id}: explanation has no (Kn) tag`);
      assert.ok(Number(tag[1]) <= loK[q.objective], `${q.id}: K${tag[1]} exceeds ${q.objective} (K${loK[q.objective]})`);
    }
    assert.strictEqual(new Set(syllabusBank.questions.map((q) => q.objective)).size, Object.keys(loK).length, `${syllabusBank.id}: every LO covered`);
    console.log(`✓ Test 9 (${syllabusBank.id}): all ${syllabusBank.questions.length} items cite syllabus LOs within their K-level; all ${Object.keys(loK).length} LOs covered`);
  }
}

console.log('🎉 ALL MCQ EXAM TESTS PASSED!');
