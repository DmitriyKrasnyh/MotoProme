export const fmt = n => n.toLocaleString('ru-RU');

export function pluralize(n, one, two, five) {
  const m = n % 100;
  if (m >= 11 && m <= 19) return `${n} ${five}`;
  const d = n % 10;
  if (d === 1) return `${n} ${one}`;
  if (d >= 2 && d <= 4) return `${n} ${two}`;
  return `${n} ${five}`;
}

export function stockInfo(stock) {
  if (stock === 0) return { className: 'stock-purple', label: 'Под заказ' };
  if (stock === 1) return { className: 'stock-red', label: 'Последний!' };
  if (stock <= 3) return { className: 'stock-red', label: `Осталось ${stock} шт.` };
  return { className: 'stock-green', label: 'В наличии' };
}

export const stars = r => '★'.repeat(r) + '☆'.repeat(5 - r);

export const catLabel = cat => ({
  sport: 'Спорт',
  naked: 'Naked',
  cruiser: 'Круизер',
  adventure: 'Эндуро-турер',
  enduro: 'Эндуро',
  scooter: 'Скутер'
}[cat] || cat);

export function pmt(principal, monthlyRate, months) {
  if (monthlyRate === 0) return principal / months;
  const r = monthlyRate;
  return principal * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
}

export function getRate(months) {
  if (months <= 12) return 0.119;
  if (months <= 24) return 0.129;
  if (months <= 36) return 0.139;
  if (months <= 60) return 0.149;
  return 0.159;
}
