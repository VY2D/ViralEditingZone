import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasRepeatLoop } from '../../site/js/asr-core.js';

const w = s => s.split(' ').map(text => ({ text }));

test('spots Whisper stuck on one word', () => {
  assert.equal(hasRepeatLoop(w('aadhaa mae paan hai hai hai hai hai hai hai hai')), true);
});
test('spots a repeated short phrase', () => {
  assert.equal(hasRepeatLoop(w('tu aa ja tu aa ja tu aa ja tu aa ja tu aa ja tu aa ja tu aa ja')), true);
});
test('leaves normal speech and short emphasis alone', () => {
  assert.equal(hasRepeatLoop(w('aaja mere paan aaja to aap')), false);
  assert.equal(hasRepeatLoop(w('no no no I said yes')), false);
});
