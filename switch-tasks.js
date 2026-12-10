// Запуск у VS Code: node switch-tasks.js  (або Run Code / F5)

const title = (t) => console.log(`\n=== ${t} ===`);

// ---------- 🟢 EASY ----------

// 4. Оцінка студента
title("4. Оцінка студента");
const grade = 4;
switch (grade) {
  case 5: console.log("Відмінно"); break;
  case 4: console.log("Добре"); break;
  case 3: console.log("Задовільно"); break;
  case 2: console.log("Незадовільно"); break;
  case 1: console.log("Дуже погано"); break;
  default: console.log("Оцінка має бути від 1 до 5");
}

// 5. Світлофор
title("5. Світлофор");
const color = "yellow";
switch (color) {
  case "red": console.log("Стій!"); break;
  case "yellow": console.log("Приготуйся!"); break;
  case "green": console.log("Можна йти!"); break;
  default: console.log("Невідомий сигнал");
}

// ---------- 🟡 MEDIUM ----------

// 6. Простий чат-бот
title("6. Чат-бот");
const message = "how are you";
switch (message) {
  case "hello": console.log("Привіт!"); break;
  case "how are you": console.log("У мене все добре!"); break;
  case "bye": console.log("До побачення!"); break;
  case "thanks": console.log("Будь ласка!"); break;
  default: console.log("Я не розумію");
}

// 7. Тип транспорту (кілька case підряд)
title("7. Тип транспорту");
const transport = "helicopter";
switch (transport) {
  case "car":
  case "bus":
  case "truck":
    console.log("Наземний транспорт");
    break;
  case "plane":
  case "helicopter":
    console.log("Повітряний транспорт");
    break;
  case "ship":
  case "boat":
    console.log("Водний транспорт");
    break;
  default:
    console.log("Невідомий транспорт");
}

// 8. Кількість днів у місяці
title("8. Дні в місяці");
const month = 2;
const year = 2024;
const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
let days;
switch (month) {
  case 2:
    days = isLeap ? 29 : 28;
    break;
  case 4:
  case 6:
  case 9:
  case 11:
    days = 30;
    break;
  case 1: case 3: case 5: case 7: case 8: case 10: case 12:
    days = 31;
    break;
  default:
    days = null;
}
console.log(days === null ? "Невірний місяць" : `${month}.${year} → ${days} днів`);

// 9. Конвертер валют
title("9. Конвертер валют");
const amount = 10;
const currency = "USD";
let rate;
switch (currency) {
  case "USD": rate = 42; break;
  case "EUR": rate = 49; break;
  case "PLN": rate = 11; break;
  default: rate = null;
}
console.log(rate === null ? "Невідома валюта" : `${amount} ${currency} → ${amount * rate} грн`);

// 10. Меню ресторану
title("10. Меню ресторану");
const dish = "sushi";
switch (dish) {
  case "pizza": console.log("200 грн"); break;
  case "burger": console.log("150 грн"); break;
  case "sushi": console.log("300 грн"); break;
  case "pasta": console.log("180 грн"); break;
  case "salad": console.log("120 грн"); break;
  default: console.log("Такої страви немає в меню");
}

// ---------- 🔴 HARD ----------

// 11. Вгадай число (switch(true))
title("11. Вгадай число");
const secret = 7;
const userNumber = 5;
switch (true) {
  case userNumber === secret:
    console.log("Ти вгадав!");
    break;
  case userNumber >= 1 && userNumber < secret:
    console.log("Загадане число більше.");
    break;
  case userNumber > secret && userNumber <= 10:
    console.log("Загадане число менше.");
    break;
  default:
    console.log("Число поза діапазоном.");
}

// 12. Ролі користувачів
title("12. Ролі");
const role = "moderator";
switch (role) {
  case "admin": console.log("Повний доступ."); break;
  case "moderator": console.log("Може видаляти коментарі."); break;
  case "user": console.log("Може переглядати контент."); break;
  case "guest": console.log("Може переглядати лише головну сторінку."); break;
  default: console.log("Доступ заборонено.");
}

// 13. Банківський термінал
title("13. Банківський термінал");
function terminal(balance, action, amount) {
  switch (action) {
    case "check":
      return `Баланс: ${balance} грн`;
    case "deposit":
      if (amount <= 0) return "Помилка: сума має бути більшою за 0";
      return `Рахунок поповнено. Баланс: ${balance + amount} грн`;
    case "withdraw":
      if (amount <= 0) return "Помилка: сума має бути більшою за 0";
      if (amount > balance) return "Помилка: недостатньо коштів";
      return `Знято ${amount} грн. Баланс: ${balance - amount} грн`;
    default:
      return "Помилка: невідома дія";
  }
}
console.log(terminal(1000, "check", 0));
console.log(terminal(1000, "deposit", 500));
console.log(terminal(1000, "withdraw", 2000));
console.log(terminal(1000, "withdraw", 300));
console.log(terminal(1000, "transfer", 100));

// 14. Статус замовлення
title("14. Статус замовлення");
const status = "shipped";
switch (status) {
  case "pending": console.log("Очікує підтвердження."); break;
  case "confirmed": console.log("Замовлення підтверджено."); break;
  case "processing": console.log("Замовлення готується."); break;
  case "shipped": console.log("Замовлення відправлено."); break;
  case "delivered": console.log("Замовлення доставлено."); break;
  case "cancelled": console.log("Замовлення скасовано."); break;
  default: console.log("Невідомий статус замовлення.");
}

// 15. Міні-RPG (вкладені switch)
title("15. RPG");
function rpg(playerClass, action) {
  switch (playerClass) {
    case "warrior":
      switch (action) {
        case "attack": return "Воїн завдає фізичної шкоди.";
        case "defend": return "Воїн піднімає щит і блокує удар.";
        case "special": return "Воїн б'є потужним ударом «Берсерк»!";
        default: return "Невідома дія.";
      }
    case "mage":
      switch (action) {
        case "attack": return "Маг використовує магічну атаку.";
        case "defend": return "Маг створює магічний бар'єр.";
        case "special": return "Маг закликає вогняний шторм!";
        default: return "Невідома дія.";
      }
    case "archer":
      switch (action) {
        case "attack": return "Лучник стріляє з лука.";
        case "defend": return "Лучник ухиляється від атаки.";
        case "special": return "Лучник випускає град стріл!";
        default: return "Невідома дія.";
      }
    default:
      return "Невідомий клас персонажа.";
  }
}
console.log(rpg("warrior", "attack"));
console.log(rpg("mage", "special"));
console.log(rpg("archer", "defend"));
console.log(rpg("thief", "attack"));

// ---------- ⭐ CHALLENGE ----------

// 16. Калькулятор
title("16. Калькулятор");
function calc(a, op, b) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return b === 0 ? "Ділення на нуль!" : a / b;
    case "%": return b === 0 ? "Ділення на нуль!" : a % b;
    case "**": return a ** b;
    default: return "Невідома операція";
  }
}
console.log("10 + 5 =", calc(10, "+", 5));
console.log("10 / 0 =", calc(10, "/", 0));
console.log("2 ** 8 =", calc(2, "**", 8));
console.log("10 % 3 =", calc(10, "%", 3));

// 17. Вибір мови
title("17. Вибір мови");
function greet(lang) {
  switch (lang) {
    case "ua": return "Привіт!";
    case "en": return "Hello!";
    case "pl": return "Cześć!";
    case "de": return "Hallo!";
    default: return "Language not supported";
  }
}
["ua", "en", "pl", "de", "fr"].forEach((l) => console.log(l, "→", greet(l)));

// 18. Підписки (fall-through: кожен рівень має можливості нижчих)
title("18. Підписки");
function features(plan) {
  const list = [];
  switch (plan) {
    case "vip":
      list.push("Персональний менеджер");
    // eslint-disable-next-line no-fallthrough
    case "premium":
      list.push("Без реклами", "Розширена аналітика");
    // eslint-disable-next-line no-fallthrough
    case "basic":
      list.push("Збереження історії");
    // eslint-disable-next-line no-fallthrough
    case "free":
      list.push("Базовий доступ");
      break;
    default:
      return ["Невідомий тип підписки"];
  }
  return list;
}
["free", "basic", "premium", "vip", "gold"].forEach((p) =>
  console.log(p, "→", features(p).join(", "))
);

// 19. Таксі
title("19. Таксі");
function taxi(carClass, km) {
  let pricePerKm;
  switch (carClass) {
    case "economy": pricePerKm = 15; break;
    case "comfort": pricePerKm = 22; break;
    case "business": pricePerKm = 35; break;
    default: return "Невідомий клас авто";
  }
  return `${carClass}: ${pricePerKm} грн/км × ${km} км = ${pricePerKm * km} грн`;
}
console.log(taxi("economy", 10));
console.log(taxi("business", 12));
console.log(taxi("limo", 5));

// 20. Інтернет-магазин (категорія → товар → ціна)
title("20. Інтернет-магазин");
function shop(category, item) {
  switch (category) {
    case "phones":
      switch (item) {
        case "iphone": return 40000;
        case "samsung": return 30000;
        case "xiaomi": return 15000;
        default: return "Такого телефону немає";
      }
    case "laptops":
      switch (item) {
        case "macbook": return 60000;
        case "lenovo": return 28000;
        case "asus": return 32000;
        default: return "Такого ноутбука немає";
      }
    case "accessories":
      switch (item) {
        case "mouse": return 800;
        case "keyboard": return 1500;
        case "headphones": return 2500;
        default: return "Такого аксесуара немає";
      }
    default:
      return "Невідома категорія";
  }
}
console.log("phones/iphone →", shop("phones", "iphone"));
console.log("laptops/lenovo →", shop("laptops", "lenovo"));
console.log("accessories/tablet →", shop("accessories", "tablet"));
console.log("toys/car →", shop("toys", "car"));
