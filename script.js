const numbers = [1,2,3,4,5];

console.log(numbers);

numbers.push(10);
console.log(numbers);

numbers.shift();
console.log(numbers);

let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

let multiplied = numbers.map(num => num * 5);
console.log(multiplied);

let average = numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
console.log(average);

let sorted = [numbers].sort((a, b) => a - b);
console.log(sorted);


const People = [
  { name: "Илон Маск", age: 53, role: "основатель Tesla и SpaceX" },
  { name: "Билли Херрингтон", age: 49, role: "Легенда" },
  { name: "Криштиану Роналду", age: 40, role: "Футболист" },
  { name: "Бо синн", age: 42, role: "злодей" },
  { name: "Тони Старк", age: 41, role: "гений миллиардер плейбой филлантроп" },
  { name: "Марк Цукерберг", age: 41, role: "Создатель Facebook" },
  { name: "Бен 10", age: 10, role: "супергерой" },
  { name: "Киану Ривз", age: 61,role: "Актёр" },
  { name: "Лионель Месси", age: 38,role: "Футболист" },
  { name: "Дуэйн Джонсон", age: 53, role: "Актёр, рестлер" },
  { name: "Мадс Миккельсон", age:59, role: "Актер" },
];

console.log("=== Все знаменитости ===");
People.forEach(person => {
  console.log(`Имя: ${person.name}`);
  console.log(`Возраст: ${person.age}`);
  console.log(`Деятельность: ${person.role}`);
  console.log('');
});

const names = People.map(person => person.name);
console.log("Массив имён:", names);

const oldest = People.reduce((prev, curr) => prev.age > curr.age ? prev : curr);
const youngest = People.reduce((prev, curr) => prev.age < curr.age ? prev : curr);

console.log(`Самый старший: ${oldest.name} (${oldest.age} лет)`);
console.log (`Самый младший: ${youngest.name} (${youngest.age} лет)`);

const ageDifference = oldest.age - youngest.age;
console.log(`Разница в возрасте между старшим и младшим: ${ageDifference} лет`);

const minors = People.filter(person => person.age < 18);
if (minors.length > 0) {
  console.log("Несовершеннолетние:");
  minors.forEach(m => console.log(`${m.name} (${m.age} лет)`));
} else {
  console.log("Несовершеннолетних нет.");
}

const olderThan20 = People.filter(person => person.age > 20);
console.log("Все, кто старше 20:");
olderThan20.forEach(p => console.log(`${p.name} (${p.age} лет)`));
