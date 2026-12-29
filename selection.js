// Усі суми в центах. Менша кількість розбіжностей важливіша за ціну.
function selectPlans(plans, seats, budget, needs) {
  if (!Number.isSafeInteger(seats) || seats < 1) throw Error('Введіть цілу кількість місць від 1.');
  if (!Number.isSafeInteger(budget) || budget < 0) throw Error('Бюджет має бути від 0.');
  if (!needs.length) throw Error('Виберіть хоча б одну функцію.');

  const ranked = plans.map(plan => {
    const monthly = seats * plan.price;
    if (!Number.isSafeInteger(monthly)) throw Error('Завелика сума.');
    const missing = needs.filter(item => !plan.features.includes(item));
    const over = Math.max(0, monthly - budget);
    const partial = missing.length > 0 || over > 0;
    const annual = monthly * 12;
    if (!Number.isSafeInteger(annual)) throw Error('Завелика річна сума.');
    return { ...plan, monthly, annual, missing, over, partial };
  });

  ranked.sort((a, b) => a.partial - b.partial ||
    a.missing.length - b.missing.length || a.monthly - b.monthly ||
    a.crm.localeCompare(b.crm, 'uk') || a.name.localeCompare(b.name, 'uk'));

  const result = [];
  for (const plan of ranked) {
    if (!result.some(item => item.crm === plan.crm)) result.push(plan);
    if (result.length === 3) break;
  }
  return result;
}

if (typeof module !== 'undefined') module.exports = { selectPlans };
