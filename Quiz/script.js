document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const questionContainer = document.getElementById("question-container");
  const questionText = document.getElementById("question-text");
  const choicesList = document.getElementById("choices-list");
  const scoreDisplay = document.getElementById("score");

  const previousBtn = document.getElementById("previous-btn");
  const crossIcon = document.getElementById("cross-btn");
  crossIcon.style.display = "none";
  const quizContainer = document.getElementById("quiz-container");
  const resultContainer = document.getElementById("result-container");

  const progressBar = document.getElementById("progress-bar");
  const scoreText = document.getElementById("score-text");

  const questions = [
    {
      question: "What is the value of Pi to two decimal places?",
      options: ["3.12", "3.14", "3.16", "3.18"],
      answer: "3.14",
    },
    {
      question: "What is 12 multiplied by 12?",
      options: ["124", "136", "144", "156"],
      answer: "144",
    },
    {
      question: "What is the square root of 81?",
      options: ["7", "8", "9", "10"],
      answer: "9",
    },
    {
      question:
        "In a right-angled triangle, what is the name of the longest side?",
      options: ["Adjacent", "Opposite", "Hypotenuse", "Base"],
      answer: "Hypotenuse",
    },
    {
      question: "How many sides does a hexagon have?",
      options: ["5", "6", "7", "8"],
      answer: "6",
    },
    {
      question: "What is the formula for the area of a circle?",
      options: ["2πr", "πr²", "πd", "2πd"],
      answer: "πr²",
    },
    {
      question: "What is 7 * 8?",
      options: ["49", "54", "56", "63"],
      answer: "56",
    },
    {
      question: "What is the next prime number after 7?",
      options: ["9", "10", "11", "12"],
      answer: "11",
    },
    {
      question: "What is 1000 divided by 10?",
      options: ["1", "10", "100", "1000"],
      answer: "100",
    },
    {
      question: "What does the Roman numeral 'C' represent?",
      options: ["50", "100", "500", "1000"],
      answer: "100",
    },
    {
      question: "How many degrees are in a full circle?",
      options: ["90", "180", "270", "360"],
      answer: "360",
    },
    {
      question: "What is the value of x if x + 5 = 12?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },
    {
      question:
        "What is an angle greater than 90 degrees but less than 180 degrees called?",
      options: ["Acute", "Obtuse", "Right", "Reflex"],
      answer: "Obtuse",
    },
    {
      question: "What is 20% of 200?",
      options: ["20", "40", "60", "80"],
      answer: "40",
    },
    {
      question: "How many vertices does a cube have?",
      options: ["4", "6", "8", "12"],
      answer: "8",
    },
    {
      question: "What is the sum of the angles in a triangle?",
      options: ["90 degrees", "180 degrees", "270 degrees", "360 degrees"],
      answer: "180 degrees",
    },
    {
      question: "What is the perimeter of a square with a side length of 5?",
      options: ["10", "15", "20", "25"],
      answer: "20",
    },
    {
      question:
        "What is the term for a number that can only be divided by itself and 1?",
      options: ["Integer", "Prime Number", "Composite Number", "Even Number"],
      answer: "Prime Number",
    },
    {
      question: "What is 5 factorial (5!)?",
      options: ["25", "60", "120", "720"],
      answer: "120",
    },
    {
      question: "Which number is not a real number?",
      options: ["-5", "0", "√2", "i (imaginary unit)"],
      answer: "i (imaginary unit)",
    },
  ];
  let currentQuestionIndex = 0;
  let score = 0;

  startBtn.addEventListener("click", startQuiz);

  function startQuiz() {
    startBtn.style.display = "none";
    crossIcon.style.display = "";
    resultContainer.classList.add("hidden");
    questionContainer.classList.remove("hidden");
    quizContainer.classList.remove("hidden");
    // showQuestion();
    loadQuiz();
  }

  previousBtn.classList.remove("hidden");

  nextBtn.classList.remove("hidden");

  // nextBtn.addEventListener("click", ()=>{
  //     currentQuestionIndex++
  //     if(currentQuestionIndex< questions.length){
  //         loadQuiz();
  //     }else{
  //         showResult();
  //     }
  // })
  previousBtn.addEventListener("click", () => {
    currentQuestionIndex--;
    if (currentQuestionIndex < questions.length) {
      loadQuiz();
    }
  });
  function showResult() {
    crossIcon.style.display = "none";
    questionContainer.classList.add("hidden");
    resultContainer.classList.remove("hidden");
    scoreDisplay.textContent = `${score} out of ${questions.length}`;
    progressBar.style.width = "100%";
  }
  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    startQuiz();
  });
  crossIcon.addEventListener("click", back);

  function back() {
    crossIcon.style.display = "none";
    resultContainer.classList.add("hidden");
    questionContainer.classList.add("hidden");
    startBtn.style.display = "";
  }
  function loadQuiz() {
    choicesList.innerHTML = "";
    choicesList.classList.remove("disabled");
    const progressPercent = (currentQuestionIndex / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    const currentQuestion = questions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    currentQuestion.options.forEach((optionText) => {
      const button = document.createElement("button");
      button.innerText = optionText;
      button.classList.add("option-btn");
      button.addEventListener("click", () =>
        checkAnswer(button, currentQuestion.answer)
      );
      choicesList.appendChild(button);
    });
  }

  function checkAnswer(selectedButton, answer) {
    const selectedAnswer = selectedButton.innerText;
    choicesList.classList.add("disabled");

    if (selectedAnswer === answer) {
      selectedButton.classList.add("correct");
      score++;
    } else {
      selectedButton.classList.add("incorrect");
      const allButtons = choicesList.getElementsByClassName("option-btn");
      for (let btn of allButtons) {
        if (btn.innerText === answer) {
          btn.classList.add("correct");
        }
      }
    }
  }

  nextBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
      loadQuiz();
    } else {
      showResult();
    }
  });
  restartBtn.addEventListener("click", () => {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    loadQuiz();
  });

  loadQuiz();
});
