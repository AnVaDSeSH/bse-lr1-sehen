// Функція budgetUsage(cost, budget) обчислює,
// який відсоток місячного бюджету займає тариф CRM.
// Результат округлити до двох знаків після коми.
// Передбачити перевірку від'ємних значень
// та нульового бюджету.
function budgetUsage(cost, budget) {
    if (cost < 0 || budget < 0) {
        throw new Error("Значення не можуть бути від'ємними");
    }
    if (budget === 0) {
        throw new Error("Бюджет не може бути нульовим");
    }
    return Number(((cost / budget) * 100).toFixed(2));
}

// Перевірка роботи функції
console.log(budgetUsage(50, 100));
console.log(budgetUsage(110, 100));
console.log(budgetUsage(75, 150));
console.log(budgetUsage(1, 3));

try {
    console.log(budgetUsage(50, 0));
} catch (error) {
    console.log(error.message);
}

try {
    console.log(budgetUsage(-10, 100));
} catch (error) {
    console.log(error.message);
}