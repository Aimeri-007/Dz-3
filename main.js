//Циклы

for (let i = 1; i <= 20; i++) {
  console.log(i);
}


for (let i = 20; i >= 1; i--) {
  console.log(i);
}


for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}


let summa = 0;
for (let i = 1; i <= 100; i++) {
  summa = summa + i;
}
console.log("Сумма чисел от 1 до 100: " + summa);


for (let i = 1; i <= 10; i++) {
  console.log("Квадрат " + i + " - " + (i * i));
}


for (let i = 1; i <= 10; i++) {
  console.log("5 * " + i + " = " + (5 * i));
}


let summaChetnyh = 0;
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    summaChetnyh = summaChetnyh + i;
  }
}
console.log("Сумма чётных чисел от 1 до 50: " + summaChetnyh);


for (let i = 0; i <= 100; i = i + 5) {
  console.log(i);
}


let kolichestvo = 0;
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    kolichestvo = kolichestvo + 1;
  }
}
console.log("Количество чисел от 1 до 100, делящихся на 7: " + kolichestvo);


//Обьекты

let user = {
  name: "Aimeri",
  age: 18,
  city: "Bishkek"
};
console.log(user.name);
console.log(user.age);
console.log(user.city);


user.age = 28;
console.log(user.age);


user.phone = "+996 700 557 033";
console.log(user.phone);


delete user.city;
console.log(user);


console.log("email" in user);


for (let key in user) {
  console.log(key);
}


for (let key in user) {
  console.log(user[key]);
}


let kol = Object.keys(user).length;
console.log("Количество свойств: " + kol);


//Массивы

let num = [1, 2, 3, 4, 5];
for (let i = 0; i < num.length; i++) {
  console.log(num[i]);
}


let sum = 0;
for (let i = 0; i < num.length; i++) {
  sum = sum + num[i];
}
console.log("Сумма элементов: " + sum);


let max = num[0];
for (let i = 1; i < num.length; i++) {
  if (num[i] > max) {
    max = num[i];
  }
}
console.log("Максимальный элемент: " + max);


let min = num[0];
for (let i = 1; i < num.length; i++) {
  if (num[i] < min) {
    min = num[i];
  }
}
console.log("Минимальный элемент: " + min);


console.log("Количество элементов: " + num.length);


let sChetnyh = 0;
for (let i = 0; i < num.length; i++) {
  if (num[i] % 2 === 0) {
    sChetnyh = sChetnyh + num[i];
  }
}
console.log("Сумма чётных элементов: " + sChetnyh);


let otric = 0;
for (let i = 0; i < num.length; i++) {
  if (num[i] < 0) {
    otric = otric + 1;
  }
}
console.log("Количество отрицательных чисел: " + otric);


let proizvedenie = 1;
for (let i = 0; i < num.length; i++) {
  proizvedenie = proizvedenie * num[i];
}
console.log("Произведение элементов: " + proizvedenie);


let indexMax = 0;
for (let i = 1; i < num.length; i++) {
  if (num[i] > num[indexMax]) {
    indexMax = i;
  }
}
console.log("Индекс максимального элемента: " + indexMax);


let indexMin = 0;
for (let i = 1; i < num.length; i++) {
  if (num[i] < num[indexMin]) {
    indexMin = i;
  }
}
console.log("Индекс минимального элемента: " + indexMin);


let e = false;
for (let i = 0; i < num.length; i++) {
  if (num[i] === 10) {
    e = true;
  }
}
console.log("Есть число 10 в массиве: " + e);


let k = 0;
for (let i = 0; i < num.length; i++) {
  if (num[i] === 7) {
    k = k + 1;
  }
}
console.log("Количество семёрок в массиве: " + k);


let p;
for (let i = 0; i < num.length; i++) {
  if (num[i] > 0) {
    p = num[i];
  }
}
console.log("Последнее положительное число: " + p);


let srednee = sum / num.length;
console.log("Среднее арифметическое: " + srednee);