let questions = [{
  category: "Cars", question: "What is the most popular car brand in the Philippines?", choices: ["Mitsubishi", "Toyota", "Suzuki"], answer: "Toyota"
}, {category: "Science", question: "What is the powerhouse of the cell?", choices: ["Nucleus", "Cell Wall", "Mitochondria"], answer: "Mitochondria"
}, {category: "History", question: "Who is the Philippine's National Hero?", choices: ["Jose Rizal", "Apolinario Mabini", "Andres Bonifacio"], answer: "Jose Rizal"
}, {category: "Food", question: "What condiment did Maria Orosa invent?", choices: ["Soy Sauce", "Banana Ketchup", "Mayonnaise"], answer: "Banana Ketchup"
}, {category: "Geography", question: "What province is Tacloban City located in?", choices: ["Samar", "Cebu", "Leyte"], answer: "Leyte"
}];

function getRandomQuestion(questions){
  const index = Math.floor(Math.random() * questions.length);
  const randomQuestion = questions[index];
  return randomQuestion;
}

function getRandomComputerChoice(choices) {
  const index = Math.floor(Math.random() * questions.length);
  const randomAnswer = choices[index];
  return randomAnswer;
}

function getResults(question, choice) {
  if(question.answer == choice){
    return "The computer's choice is correct!";
  } else {
    return `The computer's choice is wrong. The correct answer is: ${question.answer}`;
  }
}