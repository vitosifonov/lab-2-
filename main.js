// main.js — демонстрация работы всех функций
// Сивка Виталий, ОКБИ-305

const { grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade } = require('./grades');

console.log("=== Анализ успеваемости ===");
console.log("Средний балл группы:", calculateAverage(grades).toFixed(2));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Должники (ниже 60):", filterFailed(grades, 60));
console.log("Оценки с буквами:");
console.log(addLetterGrade(grades));
