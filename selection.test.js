const test = require('node:test');
const assert = require('node:assert/strict');
const { selectPlans } = require('./selection');
const all = ['Звітність', 'Календар'];
const plan = (crm, price, features = all, name = 'Старт') => ({ crm, price, features, name });
const choose = plans => selectPlans(plans, 5, 10000, all);

test('CRM-8. Беремо один тариф кожної CRM, рівність бюджету дозволена', () => {
  const result = choose([plan('A',1500), plan('A',1000), plan('B',2000)]);
  assert.deepEqual(result.map(p => p.monthly), [5000,10000]);
  assert.equal(result[1].partial,false);
});
test('CRM-9. Обидві функції за 110 доларів перед однією за 75', () => {
  const result = choose([plan('B',1500,['Звітність']), plan('A',2200)]);
  assert.equal(result[0].over,1000);
  assert.deepEqual(result[1].missing,['Календар']);
  assert.ok(result.every(p => p.partial));
});
test('FR-05. Із чотирьох тарифів показуємо три найдешевші за однакових функцій', () => {
  const plans = [3000,1000,4000,2000].map((price,i) => plan(String(i),price));
  assert.deepEqual(selectPlans(plans,1,4000,all).map(p => p.monthly),[1000,2000,3000]);
});
test('FR-04. Нульовий бюджет допускає безкоштовний тариф', () => {
  assert.equal(selectPlans([plan('A',0)],1,0,all)[0].partial,false);
});
test('CRM-10. Порожній каталог', () => assert.deepEqual(choose([]),[]));
test('Рівні ціни й функції. Сортування за назвою CRM і тарифу', () => {
  const result = choose([plan('Б',500),plan('А',500,all,'Я'),plan('А',500,all,'А')]);
  assert.equal(result[0].crm,'А');
  assert.equal(result[0].name,'А');
});
test('Пояснюємо відразу дві причини часткового збігу', () => {
  const [p] = choose([plan('А',2200,['Календар'])]);
  assert.equal(p.over,1000);
  assert.deepEqual(p.missing,['Звітність']);
});
test('Нуль місць', () => assert.throws(() => selectPlans([],0,0,all),/місць/));
test('Дробові місця', () => assert.throws(() => selectPlans([],1.5,0,all),/місць/));
test('Від’ємний бюджет', () => assert.throws(() => selectPlans([],1,-1,all),/Бюджет/));
test('Немає потрібних функцій', () => assert.throws(() => selectPlans([],1,0,[]),/функцію/));
test('CRM-13. П’ять місць по 10 доларів дають 600 доларів за рік', () => {
  const [p] = choose([plan('А',1000)]);
  assert.equal(p.annual,60000);
});
test('CRM-13. Нульова ціна не змінюється за рік', () => {
  assert.equal(choose([plan('А',0)])[0].annual,0);
});
