// Функция calculateAverage готова
// Лабораторная работа №2
// Анализ успеваемости
// Сивка Виталий, ОКБИ-305

const grades = [
  { name: "Макар", score: 85 },
  { name: "Денис", score: 92 },
  { name: "Анна", score: 78 },
  { name: "Даша", score: 88 },
  { name: "Студент_X", score: 45 }
];

// Средний балл
function calculateAverage(data) {
  if (data.length === 0) return 0;
  let sum = 0;
  for (let student of data) {
    sum += student.score;
  }
  return sum / data.length;
}

// Лучший студент
function findTopStudent(data) {
  if (data.length === 0) return null;
  let top = data[0];
  for (let student of data) {
    if (student.score > top.score) {
      top = student;
    }
  }
  return top.name;
}

// Список должников
function filterFailed(data, passScore) {
  const failed = [];
  for (let student of data) {
    if (student.score < passScore) {
      failed.push(student.name);
    }
  }
  return failed;
}

// Буквенные оценки
function addLetterGrade(data) {
  return data.map(student => {
    let letter;
    if (student.score >= 90) {
      letter = "A";
    } else if (student.score >= 75) {
      letter = "B";
    } else {
      letter = "C";
    }
    return { ...student, letter };
  });
}

module.exports = { grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade };
