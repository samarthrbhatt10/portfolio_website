import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoUrl,
  escapeHtml,
  validateContactInput,
} from './contactValidation';

test('rejects empty form with clear field errors', () => {
  const result = validateContactInput({
    name: '',
    email: '',
    inquiryType: 'hiring',
    message: '',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.message);
});

test('flags filled honeypot as spam silently', () => {
  const result = validateContactInput({
    name: 'Bot',
    email: 'bot@example.com',
    inquiryType: 'general',
    message: 'Spam message that is long enough to pass length check.',
    website: 'https://spam.example',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('accepts valid hiring inquiry and trims/lowercases email', () => {
  const result = validateContactInput({
    name: '  Ananya Sharma  ',
    email: '  Ananya@Company.IO  ',
    inquiryType: 'hiring',
    company: '  Linear Labs ',
    message: 'We saw PULSE and CarbonZero and would love to schedule an SDE-I intro call.',
  });
  assert.equal(result.valid, true);
  assert.equal(result.sanitized?.name, 'Ananya Sharma');
  assert.equal(result.sanitized?.email, 'ananya@company.io');
  assert.equal(result.sanitized?.company, 'Linear Labs');
});

test('escapes HTML special characters safely', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script> & \'quote\''),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;quote&#39;',
  );
});

test('builds properly encoded mailto URL', () => {
  const url = buildMailtoUrl('samarthrbhatt10@gmail.com', {
    name: 'Rohan Mehta',
    email: 'rohan@startup.in',
    inquiryType: 'client',
    company: 'Kite Supply',
    message: 'Interested in building an AI operations dashboard.',
  });
  assert.ok(url.startsWith('mailto:samarthrbhatt10%40gmail.com?subject='));
  assert.ok(url.includes('Client%20Project%20from%20Rohan%20Mehta'));
  assert.ok(url.includes('Kite%20Supply'));
});
