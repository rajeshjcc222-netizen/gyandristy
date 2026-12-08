import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeOfflineStudyInput,
  detectComparisonPair,
  evaluateQuiz,
  extractFormulas,
  extractKeyTerms,
} from './offlineEngine';
import { NCERT_SAMPLES } from '../data/ncertSamples';

test('all 3 NCERT samples satisfy complete StudyPack structural invariants', () => {
  const sampleKeys = Object.keys(NCERT_SAMPLES);
  assert.equal(sampleKeys.length, 3);

  for (const key of sampleKeys) {
    const pack = NCERT_SAMPLES[key];
    assert.equal(pack.mindMap.branches.length, 5, `${key} should have 5 mind-map branches`);
    assert.equal(pack.flashcards.length, 6, `${key} should have 6 flashcards`);
    assert.equal(pack.mcqs.length, 10, `${key} should have 10 MCQs`);
    assert.equal(pack.paper.totalMarks, 20, `${key} paper should total 20 marks`);

    const paperSum =
      pack.paper.sectionA.length * 1 +
      pack.paper.sectionB.reduce((acc, q) => acc + q.marks, 0) +
      pack.paper.sectionC.reduce((acc, q) => acc + q.marks, 0);
    assert.equal(paperSum, 20, `${key} paper section marks must sum to 20`);

    for (const mcq of pack.mcqs) {
      assert.ok(
        mcq.correctIndex >= 0 && mcq.correctIndex < mcq.options.length,
        `Valid correctIndex for ${mcq.id}`
      );
    }
  }
});

test('extractFormulas detects physics and chemical equations accurately', () => {
  const formulas = extractFormulas(
    'Ohm law states V = I * R at constant temperature and 6CO2 + 6H2O -> C6H12O6 + 6O2.'
  );
  assert.ok(formulas.some((f) => f.includes('V = I * R')));
  assert.ok(formulas.some((f) => f.includes('6CO2 + 6H2O -> C6H12O6 + 6O2')));
});

test('detectComparisonPair identifies explicit vs and difference-between patterns', () => {
  assert.deepEqual(detectComparisonPair('Compare Speed vs Velocity in Class 9', ''), [
    'Speed',
    'Velocity',
  ]);
  assert.deepEqual(
    detectComparisonPair('Write the difference between Aerobic and Anaerobic.', ''),
    ['Aerobic', 'Anaerobic']
  );
});

test('extractKeyTerms surfaces domain scientific terms', () => {
  const terms = extractKeyTerms(
    'In electromagnetic induction, changing Magnetic flux produces an induced Current inside a Conductor.'
  );
  assert.ok(terms.length >= 3);
  assert.ok(terms.some((t) => /magnetic|current|conductor|induction/i.test(t)));
});

test('analyzeOfflineStudyInput generates a valid dynamic StudyPack for custom Ohm Law input', () => {
  const pack = analyzeOfflineStudyInput(
    "Ohm's Law states that at constant temperature, voltage across a conductor is proportional to current: V = I * R. Compare Ohmic vs Non-Ohmic conductors.",
    'Class 10'
  );
  assert.equal(pack.sourceType, 'offline-nlp');
  assert.equal(pack.subject, 'Physics');
  assert.equal(pack.mindMap.branches.length, 5);
  assert.equal(pack.mcqs.length, 10);
  assert.equal(pack.flashcards.length, 6);
  assert.ok(pack.extracted.formulas.some((f) => f.includes('V = I * R')));
  assert.ok(pack.comparison.leftHeader.toLowerCase().includes('ohmic'));
});

test('evaluateQuiz scores answers and computes weak areas accurately', () => {
  const mcqs = NCERT_SAMPLES.photosynthesis.mcqs;
  const answers: Record<string, number> = {};
  mcqs.forEach((q, idx) => {
    answers[q.id] = idx < 7 ? q.correctIndex : (q.correctIndex + 1) % 4;
  });

  const result = evaluateQuiz(mcqs, answers);
  assert.equal(result.score, 7);
  assert.equal(result.total, 10);
  assert.equal(result.percentage, 70);
  assert.equal(result.answeredCount, 10);
  assert.ok(result.weakAreas.length >= 1);
  assert.equal(
    result.weakAreas.reduce((sum, w) => sum + w.missedCount, 0),
    3
  );
});
