// 2.1 Программа, которая запрашивает у пользователя последовательно день его рождения, месяц и год:

const day = prompt("Введите день рождения (например, 15):");
const month = prompt("Введите месяц рождения (например, 08):");
const year = prompt("Введите год рождения (например, 2000):");
const formattedDay = day.padStart(2, "0");
const formattedMonth = month.padStart(2, "0");
alert(`Ваша дата рождения: ${formattedDay}.${formattedMonth}.${year}`);

// 2.2 Функция, которая определяет какому дню недели соответствует эта дата: 

function getWeekDay(day, month, year) {
  const date = new Date(year, month - 1, day);
  const days = [
    "Воскресенье",
    "Понедельник",
    "Вторник",
    "Среда",
    "Четверг",
    "Пятница",
    "Суббота"
  ];
  return days[date.getDay()];
}
const day = +prompt("Введите день:");
const month = +prompt("Введите месяц:");
const year = +prompt("Введите год:");

alert(`Это был(будет): ${getWeekDay(day, month, year)}`);

// 2.3 Функцяю, которая определяет - высокосный это был год, или нет: 

function isLeapYear(year) {
  return (year % 400 === 0) || (year % 4 === 0 && year % 100 !== 0);
}
const year = +prompt("Введите год:");

if (isLeapYear(year)) {
  alert(`${year} — високосный год`);
} else {
  alert(`${year} — не високосный год`);
}

// 2.4 Функция, которая определяет сколько сейчас лет пользователю: 

function getAge(day, month, year) {
  const today = new Date();
  let age = today.getFullYear() - year;
  const hasBirthdayPassed =
    today.getMonth() > (month - 1) ||
    (today.getMonth() === (month - 1) && today.getDate() >= day);

  if (!hasBirthdayPassed) {
    age--;
  }

  return age;
}
const day = +prompt("Введите день рождения:");
const month = +prompt("Введите месяц рождения:");
const year = +prompt("Введите год рождения:");

alert(`Вам сейчас ${getAge(day, month, year)} лет`);

// 2.5 Вывод в консоль даты рождения пользователя в формате дд мм гггг, где цифры прорисованы звёздочками (*), как на электронном табло:

const DIGITS = {
  "0": ["***","* *","* *","* *","***"],
  "1": ["  *","  *","  *","  *","  *"],
  "2": ["***","  *","***","*  ","***"],
  "3": ["***","  *","***","  *","***"],
  "4": ["* *","* *","***","  *","  *"],
  "5": ["***","*  ","***","  *","***"],
  "6": ["***","*  ","***","* *","***"],
  "7": ["***","  *","  *","  *","  *"],
  "8": ["***","* *","***","* *","***"],
  "9": ["***","* *","***","  *","***"],
  " ": ["   ","   ","   ","   ","   "]
};

/** 
*  @param {number|string} day  
*  @param {number|string} month 
*  @param {number|string} year  
*/

function printDateAscii(day, month, year) {
  const dd = String(day).padStart(2, "0");
  const mm = String(month).padStart(2, "0");
  const yyyy = String(year).padStart(4, "0");

  const dateStr = `${dd} ${mm} ${yyyy}`;

  const lines = Array(5).fill("");

  for (let row = 0; row < 5; row++) {
    const parts = [];
    for (const ch of dateStr) {
      parts.push(DIGITS[ch][row]);
    }
    lines[row] = parts.join(" ");
  }

  console.log(lines.join("\n"));
}

printDateAscii(7, 3, 2004);