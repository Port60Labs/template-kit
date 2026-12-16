import test from 'node:test';
import assert from 'node:assert/strict';
import { localizedEventStatus } from '../src/vendor/engine/locale.mjs';

test('event cards translate the booking status and preserve the supplied price', () => {
  assert.equal(localizedEventStatus('From £12.50', 'ar'), 'من £12.50');
  assert.equal(localizedEventStatus('Sold out', 'ar'), 'اكتمل العدد');
  assert.equal(localizedEventStatus('From £12.50', 'en-GB'), 'From £12.50');
});
