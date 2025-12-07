let field1 = prompt("Введіть перше поле:");
let field2 = prompt("Введіть друге поле:");

if (field1 !== "" && field2 !== "") {
  console.log("Обидва поля заповнені");
} else {
  console.log("Не всі поля заповнені");
}

let num1 = Number(prompt("Введіть перше число:"));
let num2 = Number(prompt("Введіть друге число:"));
let sum = num1 + num2;

if (sum > 10) {
  console.log("Сума більша за 10");
} else {
  console.log("Сума менша або дорівнює 10");
}

let text = prompt("Введіть текст:");
if (text.includes("JavaScript")) {
  console.log("Текст містить слово JavaScript");
} else {
  console.log("Текст не містить слово JavaScript");
}

let number = Number(prompt("Введіть число:"));
if (number > 10 && number < 20) {
  console.log("Число входить в діапазон від 10 до 20");
} else {
  console.log("Число не входить в діапазон від 10 до 20");
}

let name = prompt("Введіть ім'я:");
let email = prompt("Введіть email:");
let password = prompt("Введіть пароль:");

let isNameValid = name.length >= 3;
let isEmailValid =
  email.includes("@") && email.indexOf(".") > email.indexOf("@");
let isPasswordValid = password.length >= 6;

if (isNameValid && isEmailValid && isPasswordValid) {
  console.log("Перенаправлення на іншу сторінку");
} else {
  console.log("Помилка: неправильне заповнення");
}
