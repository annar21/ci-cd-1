import { add } from "./add.js"

describe('add function: ', () => {
  test('works correct for non-negative values', () => {
    expect(add(1,2)).toBe(3);
  })
})