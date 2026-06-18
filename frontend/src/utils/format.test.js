import { describe, it, expect } from 'vitest';
import { fmt, pluralize, stockInfo, stars, catLabel, pmt, getRate } from './format.js';

describe('fmt', () => {
  it('formats numbers with spaces', () => {
    expect(fmt(1500000)).toMatch(/1.*500.*000/);
  });
  it('handles zero', () => {
    expect(fmt(0)).toBe('0');
  });
});

describe('pluralize', () => {
  it('singular (1)', () => {
    expect(pluralize(1, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('1 мотоцикл');
  });
  it('few (2-4)', () => {
    expect(pluralize(3, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('3 мотоцикла');
  });
  it('many (5-20)', () => {
    expect(pluralize(14, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('14 мотоциклов');
  });
  it('teens use five-form (11-19)', () => {
    expect(pluralize(11, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('11 мотоциклов');
    expect(pluralize(12, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('12 мотоциклов');
  });
  it('21 uses singular', () => {
    expect(pluralize(21, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('21 мотоцикл');
  });
  it('22-24 uses few-form', () => {
    expect(pluralize(22, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('22 мотоцикла');
  });
  it('0 uses five-form', () => {
    expect(pluralize(0, 'мотоцикл', 'мотоцикла', 'мотоциклов')).toBe('0 мотоциклов');
  });
});

describe('stockInfo', () => {
  it('stock 0 → Под заказ', () => {
    expect(stockInfo(0)).toEqual({ className: 'stock-purple', label: 'Под заказ' });
  });
  it('stock 1 → Последний!', () => {
    expect(stockInfo(1)).toEqual({ className: 'stock-red', label: 'Последний!' });
  });
  it('stock 2-3 → Осталось N шт.', () => {
    expect(stockInfo(2).label).toBe('Осталось 2 шт.');
    expect(stockInfo(3).label).toBe('Осталось 3 шт.');
  });
  it('stock 4+ → В наличии', () => {
    expect(stockInfo(5)).toEqual({ className: 'stock-green', label: 'В наличии' });
  });
});

describe('stars', () => {
  it('renders 5 stars', () => {
    expect(stars(5)).toBe('★★★★★');
  });
  it('renders 0 stars', () => {
    expect(stars(0)).toBe('☆☆☆☆☆');
  });
  it('renders mixed', () => {
    expect(stars(3)).toBe('★★★☆☆');
  });
});

describe('catLabel', () => {
  it('maps known categories', () => {
    expect(catLabel('sport')).toBe('Спорт');
    expect(catLabel('naked')).toBe('Naked');
    expect(catLabel('cruiser')).toBe('Круизер');
  });
  it('returns input for unknown category', () => {
    expect(catLabel('custom')).toBe('custom');
  });
});

describe('pmt', () => {
  it('calculates monthly payment', () => {
    const result = pmt(1000000, 0.149 / 12, 36);
    expect(result).toBeGreaterThan(30000);
    expect(result).toBeLessThan(40000);
  });
  it('handles zero rate', () => {
    expect(pmt(1200, 0, 12)).toBe(100);
  });
});

describe('getRate', () => {
  it('returns correct rates by term', () => {
    expect(getRate(12)).toBe(0.119);
    expect(getRate(24)).toBe(0.129);
    expect(getRate(36)).toBe(0.139);
    expect(getRate(60)).toBe(0.149);
    expect(getRate(72)).toBe(0.159);
  });
});
