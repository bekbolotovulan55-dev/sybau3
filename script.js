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
  { name: "Илон Маск", age: 53, occupation: "основатель Tesla и SpaceX" },
  { name: "Билли Херрингтон", age: 49, occupation: "Актер" },
  { name: "Криштиану Роналду", age: 40, occupation: "Футболист" },
  { name: "Энн Хетуей", age: 42, occupation: "Актриса" },
  { name: "Тони Старк", age: 41, occupation: "гений миллиардер плейбой филлантроп" },
  { name: "Марк Цукерберг", age: 41, occupation: "Создатель Facebook" },
  { name: "Бен 10", age: 10, occupation: "супергерой" },
  { name: "Киану Ривз", age: 61, occupation: "Актёр" },
  { name: "Лионель Месси", age: 38, occupation: "Футболист" },
  { name: "Дуэйн Джонсон", age: 53, occupation: "Актёр, рестлер" }
];

People.forEach(person => {
  console.log("Имя: ${person.name}");
  console.log("Возраст: ${person.age}");
  console.log("Деятельность: ${person.occupation}");
  console.log('');
});

