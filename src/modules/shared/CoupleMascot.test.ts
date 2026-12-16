import { expect, it } from 'vitest'
import { mascotPose } from './CoupleMascot'

it.each([
  [0, 0, 0, 'rest'],
  [0, 4, 0, 'sleep'],
  [1, 100, 1, 'wake'],
  [1, 4, 25, 'wake'],
  [26, 100, 26, 'together'],
  [1, 2, 50, 'together'],
  [51, 100, 51, 'cheer'],
  [99, 100, 99, 'cheer'],
  [299, 300, 100, 'cheer'],
  [1, 1, 100, 'hug'],
] as const)('shows the right pose for %i of %i at %i%%', (completed, total, percent, pose) => {
  expect(mascotPose({ completed, total, percent })).toBe(pose)
})
