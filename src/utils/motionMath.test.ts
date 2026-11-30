import assert from 'node:assert/strict';
import test from 'node:test';
import {
  computeCardTilt,
  computeMagneticOffset,
  computeVelocityFactor,
  shouldShowIntroCurtain,
} from './motionMath.ts';

test('computeMagneticOffset centers at zero and clamps extreme cursor distance', () => {
  const rect = { left: 100, top: 200, width: 120, height: 40 };
  const center = computeMagneticOffset(160, 220, rect, 0.3, 10);
  assert.deepEqual(center, { x: 0, y: 0 });

  const far = computeMagneticOffset(500, -100, rect, 0.5, 8);
  assert.deepEqual(far, { x: 8, y: -8 });

  const zeroRect = computeMagneticOffset(10, 10, { left: 0, top: 0, width: 0, height: 0 });
  assert.deepEqual(zeroRect, { x: 0, y: 0 });
});

test('computeCardTilt maps corners to bounded perspective tilt angles', () => {
  const rect = { left: 0, top: 0, width: 200, height: 100 };

  const center = computeCardTilt(100, 50, rect, 6);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

  const topRight = computeCardTilt(200, 0, rect, 6);
  assert.deepEqual(topRight, { rotateX: 6, rotateY: 6, glareX: 100, glareY: 0 });

  const outOfBounds = computeCardTilt(-500, 500, rect, 6);
  assert.deepEqual(outOfBounds, { rotateX: -6, rotateY: -6, glareX: 0, glareY: 100 });
});

test('computeVelocityFactor preserves idle flow and caps scroll momentum', () => {
  assert.equal(computeVelocityFactor(0, 1, 4), 1);
  assert.equal(computeVelocityFactor(900, 1, 4), 2);
  assert.equal(computeVelocityFactor(12000, 1, 4), 4);
  assert.equal(computeVelocityFactor(-900, 1, 4), -2);
  assert.equal(computeVelocityFactor(Number.NaN, 1, 4), 1);
});

test('shouldShowIntroCurtain respects reduced motion, deep links, session state, and autostart', () => {
  assert.equal(
    shouldShowIntroCurtain({
      pathname: '/',
      search: '',
      reducedMotion: false,
      sessionSeen: false,
    }),
    true,
  );

  assert.equal(
    shouldShowIntroCurtain({
      pathname: '/',
      search: '?autostart=1',
      reducedMotion: false,
      sessionSeen: false,
    }),
    false,
  );

  assert.equal(
    shouldShowIntroCurtain({
      pathname: '/work/pulse',
      search: '',
      reducedMotion: false,
      sessionSeen: false,
    }),
    false,
  );

  assert.equal(
    shouldShowIntroCurtain({
      pathname: '/',
      search: '',
      reducedMotion: true,
      sessionSeen: false,
    }),
    false,
  );

  assert.equal(
    shouldShowIntroCurtain({
      pathname: '/',
      search: '',
      reducedMotion: false,
      sessionSeen: true,
    }),
    false,
  );
});
