const { add } = require('./Add');

describe('add function', () => {
  test('adds two positive numbers correctly', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds two negative numbers correctly', () => {
    expect(add(-2, -3)).toBe(-5);
  });

  test('adds a positive and negative number correctly', () => {
    expect(add(5, -3)).toBe(2);
  });

  test('adds zero to a number correctly', () => {
    expect(add(5, 0)).toBe(5);
  });

  test('adds two zeros correctly', () => {
    expect(add(0, 0)).toBe(0);
  });

  test('adds decimal numbers correctly', () => {
    expect(add(1.5, 2.3)).toBeCloseTo(3.8);
  });

  test('adds large numbers correctly', () => {
    expect(add(1000000, 2000000)).toBe(3000000);
  });
});