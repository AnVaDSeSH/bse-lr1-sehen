const plans = [
  {crm:'Лінія', name:'Старт', price:1000, features:['Звітність','Календар']},
  {crm:'Лінія', name:'Плюс', price:1500, features:['Звітність','Календар','Чат']},
  {crm:'Вектор', name:'Команда', price:2000, features:['Звітність','Календар']},
  {crm:'Орбіта', name:'Про', price:2200, features:['Звітність','Календар','Чат']},
  {crm:'Крок', name:'Базовий', price:1500, features:['Звітність']},
  {crm:'Пульс', name:'Вільний', price:0, features:['Чат']}
];
const byId = id => document.getElementById(id);
const usd = cents => (cents / 100).toLocaleString('uk-UA', {maximumFractionDigits:2}) + ' $';
const results = byId('results');
const form = document.querySelector('form');

function append(parent, tag, text, style = '') {
  const item = document.createElement(tag);
  item.className = style;
  item.textContent = text;
  parent.append(item);
  return item;
}

function show() {
  results.replaceChildren();
  const seats = Number(byId('seats').value);
  const raw = byId('budget').value.trim().replace(',', '.');
  const budget = Math.round(Number(raw) * 100);
  const needs = [...form.querySelectorAll(':checked')].map(x => x.value);
  const seatsOK = Number.isSafeInteger(seats) && seats >= 1 &&
    plans.every(p => Number.isSafeInteger(seats * p.price * 12));
  const budgetOK = /^\d+([.]\d{1,2})?$/.test(raw) && Number.isSafeInteger(budget);
  byId('seatsError').textContent = seatsOK ? '' : 'Введіть ціле число від 1 у межах точності розрахунку.';
  byId('budgetError').textContent = budgetOK ? '' : 'Введіть суму від 0, до двох знаків після коми.';
  byId('needsError').textContent = needs.length ? '' : 'Виберіть хоча б одну функцію.';
  if (!seatsOK || !budgetOK || !needs.length) {
    results.textContent = 'Перевірте позначені поля.';
    return;
  }
  const matches = selectPlans(plans, seats, budget, needs);
  if (!matches.length) results.textContent = 'Дані про CRM відсутні';
  for (const p of matches) {
    const card = append(results, 'article', '');
    const line = append(card, 'div', '', 'line');
    append(line, 'b', p.crm + ' · ' + p.name);
    append(line, 'strong', usd(p.monthly) + ' / міс.');
    append(card, 'p', seats + ' × ' + usd(p.price) + ' за місце');
    append(card, 'p', 'За 12 місяців — ' + usd(p.annual));
    const reasons = [];
    if (p.over) reasons.push('Понад бюджет на ' + usd(p.over));
    if (p.missing.length) reasons.push('Бракує функцій — ' + p.missing.join(', '));
    append(card, 'p', p.partial ? 'Частковий збіг. ' + reasons.join('. ') : 'Повний збіг',
      p.partial ? 'partial' : 'match');
  }
}
for (const p of plans) {
  append(byId('list'), 'p', p.crm + ' · ' + p.name + ' — ' + usd(p.price) +
    ' за місце / міс. · ' + p.features.join(', '));
}
form.onsubmit = event => { event.preventDefault(); show(); };
form.oninput = () => { results.textContent = 'Натисніть «Підібрати тарифи», щоб оновити результат.'; };
show();
