const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const coinDisplay = document.getElementById("coin-display");
const coinCountEl = document.getElementById("coin-count");

const startBtn = document.getElementById("start-btn");
const startPersonalTalkBtn = document.getElementById("start-personal-talk");
const startHealthWealthBtn = document.getElementById("start-health-wealth");
const generateAiQuizBtn = document.getElementById("generate-ai-quiz-btn");
const aiTopicInput = document.getElementById("ai-topic-input");
const playAgainBtn = document.getElementById("play-again-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const quitBtn = document.getElementById("quit-btn");

const categorySelect = document.getElementById("category");
const numQuestionsSelect = document.getElementById("num-questions");

const currentQuestionEl = document.getElementById("current-question");
const totalQuestionsEl = document.getElementById("total-questions");
const timerEl = document.getElementById("timer");
const questionTextEl = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const guessIconContainer = document.getElementById("guess-icon-container");
const guessIcon = document.getElementById("guess-icon");
const hintCountEl = document.getElementById("hint-count");

const gradeEl = document.getElementById("grade");
const coinAwardMessageEl = document.getElementById("coin-award-message");
const resultTotalEl = document.getElementById("result-total");
const resultCorrectEl = document.getElementById("result-correct");
const resultWrongEl = document.getElementById("result-wrong");
const resultSkippedEl = document.getElementById("result-skipped");
const reviewAnswersEl = document.getElementById("review-answers");

const messageModal = document.getElementById("message-modal");
const modalContent = document.getElementById("modal-content");

const quizData = {
  programming: [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Trainer Marking Language",
        "Hyper Text Marketing Language",
        "Hyper Text Markup Language",
        "Hyperlink and Text Markup Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question:
        "Which CSS property is used to change the text color of an element?",
      options: ["font-color", "text-color", "color", "background-color"],
      answer: "color",
    },
    {
      question:
        "In JavaScript, what is a block of code designed to perform a particular task called?",
      options: ["Variable", "Function", "String", "Array"],
      answer: "Function",
    },
    {
      question: "Which company developed JavaScript?",
      options: ["Microsoft", "Google", "Sun Microsystems", "Netscape"],
      answer: "Netscape",
    },
    {
      question: "What is the correct way to write a comment in JavaScript?",
      options: [
        "<!-- This is a comment -->",
        "/* This is a comment */",
        "// This is a comment",
        "## This is a comment",
      ],
      answer: "// This is a comment",
    },
    {
      question: "Which tag is used to define an unordered list?",
      options: ["<ul>", "<ol>", "<li>", "<dl>"],
      answer: "<ul>",
    },
    {
      question: "What does 'git clone' do?",
      options: [
        "Creates a new branch",
        "Deletes a repository",
        "Copies a remote repository",
        "Merges branches",
      ],
      answer: "Copies a remote repository",
    },
    {
      question: "What is the result of `2 + '2'` in JavaScript?",
      options: ["4", "22", "Error", "NaN"],
      answer: "22",
    },
    {
      question: "Which of these is NOT a programming language?",
      options: ["Python", "Java", "HTML", "C++"],
      answer: "HTML",
    },
    {
      question: "What does API stand for?",
      options: [
        "Application Programming Interface",
        "Advanced Program Integration",
        "Application Process Interface",
        "Automated Programming Input",
      ],
      answer: "Application Programming Interface",
    },
    {
      question: "Which data structure uses LIFO?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      answer: "Stack",
    },
    {
      question: "How do you declare a constant in JavaScript?",
      options: ["var", "let", "const", "constant"],
      answer: "const",
    },
    {
      question: "What is the main purpose of a constructor in a class?",
      options: [
        "To destroy objects",
        "To create and initialize objects",
        "To perform calculations",
        "To handle events",
      ],
      answer: "To create and initialize objects",
    },
    {
      question: "Which of the following is a dynamically typed language?",
      options: ["Java", "C#", "Python", "C++"],
      answer: "Python",
    },
    {
      question: "What is JSON?",
      options: [
        "A JavaScript function",
        "A database",
        "A lightweight data-interchange format",
        "A styling language",
      ],
      answer: "A lightweight data-interchange format",
    },
    {
      question: "Which operator is used for strict equality in JavaScript?",
      options: ["==", "=", "===", "!="],
      answer: "===",
    },
    {
      question: "What is the time complexity of a binary search algorithm?",
      options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"],
      answer: "O(log n)",
    },
    {
      question:
        "Which method is used to add an element to the end of an array in JavaScript?",
      options: ["push()", "pop()", "shift()", "unshift()"],
      answer: "push()",
    },
    {
      question: "What does SQL stand for?",
      options: [
        "Structured Query Language",
        "Simple Question Language",
        "Standard Query Language",
        "Stylish Question Language",
      ],
      answer: "Structured Query Language",
    },
    {
      question: "What is the default port for HTTP?",
      options: ["8080", "443", "21", "80"],
      answer: "80",
    },
  ],
  gaming: [
    {
      question:
        "In 'The Legend of Zelda', what is the name of the main protagonist?",
      options: ["Zelda", "Ganon", "Link", "Epona"],
      answer: "Link",
    },
    {
      question: "Which game features a character named 'Master Chief'?",
      options: ["Call of Duty", "Halo", "Gears of War", "Destiny"],
      answer: "Halo",
    },
    {
      question: "What is the best-selling video game of all time?",
      options: [
        "Tetris",
        "Grand Theft Auto V",
        "Minecraft",
        "Super Mario Bros.",
      ],
      answer: "Minecraft",
    },
    {
      question: "'Pac-Man' was released in which year?",
      options: ["1978", "1980", "1982", "1985"],
      answer: "1980",
    },
    {
      question: "What company developed the 'PlayStation' console?",
      options: ["Nintendo", "Microsoft", "Sega", "Sony"],
      answer: "Sony",
    },
    {
      question: "Which of these is not a 'Pokemon' type?",
      options: ["Ghost", "Sound", "Fairy", "Dragon"],
      answer: "Sound",
    },
    {
      question:
        "What is the name of the plumber duo in Nintendo's famous franchise?",
      options: [
        "Mario and Luigi",
        "Wario and Waluigi",
        "Sonic and Tails",
        "Ratchet and Clank",
      ],
      answer: "Mario and Luigi",
    },
    {
      question: "In 'Fortnite', what is the main objective?",
      options: [
        "Be the last one standing",
        "Capture the flag",
        "Plant the bomb",
        "Solve puzzles",
      ],
      answer: "Be the last one standing",
    },
    {
      question: "The game 'Among Us' is set in what environment?",
      options: [
        "A haunted house",
        "A medieval castle",
        "A spaceship",
        "A desert island",
      ],
      answer: "A spaceship",
    },
    {
      question: "Which game is known for the phrase 'The cake is a lie'?",
      options: ["Half-Life 2", "Portal", "BioShock", "Team Fortress 2"],
      answer: "Portal",
    },
    {
      question: "What does 'NPC' stand for in gaming?",
      options: [
        "Non-Player Character",
        "New Player Challenge",
        "Normal Power Charge",
        "Network Protocol Control",
      ],
      answer: "Non-Player Character",
    },
    {
      question: "Which company is behind the 'Unreal Engine'?",
      options: [
        "Unity Technologies",
        "Crytek",
        "Valve Corporation",
        "Epic Games",
      ],
      answer: "Epic Games",
    },
    {
      question: "In 'League of Legends', what is the main map called?",
      options: [
        "Summoner's Rift",
        "Howling Abyss",
        "Twisted Treeline",
        "Crystal Scar",
      ],
      answer: "Summoner's Rift",
    },
    {
      question: "What is the primary currency in 'Animal Crossing'?",
      options: ["Coins", "Gems", "Bells", "Rupees"],
      answer: "Bells",
    },
    {
      question: "The 'Witcher' game series is based on books by which author?",
      options: [
        "J.R.R. Tolkien",
        "George R.R. Martin",
        "Andrzej Sapkowski",
        "J.K. Rowling",
      ],
      answer: "Andrzej Sapkowski",
    },
    {
      question: "Which game popularized the battle royale genre?",
      options: [
        "Fortnite",
        "Apex Legends",
        "PUBG: Battlegrounds",
        "Call of Duty: Warzone",
      ],
      answer: "PUBG: Battlegrounds",
    },
    {
      question:
        "What is the name of the main antagonist in the 'Final Fantasy VII'?",
      options: [
        "Cloud Strife",
        "Sephiroth",
        "Aerith Gainsborough",
        "Tifa Lockhart",
      ],
      answer: "Sephiroth",
    },
    {
      question: "Which of these is a fighting game franchise?",
      options: ["The Sims", "Civilization", "Street Fighter", "FIFA"],
      answer: "Street Fighter",
    },
    {
      question: "In 'Minecraft', what do you need to mine diamonds?",
      options: [
        "A wooden pickaxe",
        "A stone pickaxe",
        "An iron pickaxe",
        "A gold pickaxe",
      ],
      answer: "An iron pickaxe",
    },
    {
      question: "What is the name of the ghost-hunting team in 'Phasmophobia'?",
      options: [
        "Ghostbusters",
        "There is no official name",
        "Specter Squad",
        "Paranormal Investigators",
      ],
      answer: "There is no official name",
    },
  ],
  mathematics: [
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
  ],
  entertainment: [
    {
      question: "Who wrote the 'Harry Potter' series?",
      options: [
        "J.R.R. Tolkien",
        "George R.R. Martin",
        "J.K. Rowling",
        "Stephen King",
      ],
      answer: "J.K. Rowling",
    },
    {
      question:
        "Which movie won the first-ever Academy Award for Best Picture?",
      options: ["The Jazz Singer", "Metropolis", "Wings", "Sunrise"],
      answer: "Wings",
    },
    {
      question: "Who is known as the 'King of Pop'?",
      options: ["Elvis Presley", "Michael Jackson", "Prince", "James Brown"],
      answer: "Michael Jackson",
    },
    {
      question:
        "In the TV show 'Friends', what is the name of Ross and Monica's dog?",
      options: ["Marcel", "LaPooh", "Chi-Chi", "Buddy"],
      answer: "Chi-Chi",
    },
    {
      question: "Which artist painted the Mona Lisa?",
      options: [
        "Vincent van Gogh",
        "Pablo Picasso",
        "Leonardo da Vinci",
        "Michelangelo",
      ],
      answer: "Leonardo da Vinci",
    },
    {
      question: "What is the name of the fictional city where Batman operates?",
      options: ["Metropolis", "Star City", "Central City", "Gotham City"],
      answer: "Gotham City",
    },
    {
      question: "Who directed the movie 'Pulp Fiction'?",
      options: [
        "Steven Spielberg",
        "Martin Scorsese",
        "Quentin Tarantino",
        "James Cameron",
      ],
      answer: "Quentin Tarantino",
    },
    {
      question: "Which band released the album 'The Dark Side of the Moon'?",
      options: [
        "The Beatles",
        "Led Zeppelin",
        "Pink Floyd",
        "The Rolling Stones",
      ],
      answer: "Pink Floyd",
    },
    {
      question:
        "What is the highest-grossing film of all time (unadjusted for inflation)?",
      options: [
        "Titanic",
        "Avatar",
        "Avengers: Endgame",
        "Star Wars: The Force Awakens",
      ],
      answer: "Avatar",
    },
    {
      question:
        "Who plays the character of Iron Man in the Marvel Cinematic Universe?",
      options: [
        "Chris Evans",
        "Chris Hemsworth",
        "Mark Ruffalo",
        "Robert Downey Jr.",
      ],
      answer: "Robert Downey Jr.",
    },
    {
      question: "Which country is the origin of the musical genre 'reggae'?",
      options: ["Brazil", "Jamaica", "Cuba", "Nigeria"],
      answer: "Jamaica",
    },
    {
      question: "What is the name of the lead singer of the band 'Queen'?",
      options: ["Freddie Mercury", "Roger Taylor", "Brian May", "John Deacon"],
      answer: "Freddie Mercury",
    },
    {
      question: "Which TV series is set in the fictional land of Westeros?",
      options: [
        "The Witcher",
        "Lord of the Rings",
        "Game of Thrones",
        "Vikings",
      ],
      answer: "Game of Thrones",
    },
    {
      question: "Who is the creator of the 'Star Wars' franchise?",
      options: [
        "J.J. Abrams",
        "George Lucas",
        "Steven Spielberg",
        "James Cameron",
      ],
      answer: "George Lucas",
    },
    {
      question: "Which Disney princess has a tiger named Rajah?",
      options: ["Ariel", "Jasmine", "Belle", "Pocahontas"],
      answer: "Jasmine",
    },
    {
      question: "What is the name of the wizarding school in Harry Potter?",
      options: ["Beauxbatons", "Durmstrang", "Hogwarts", "Ilvermorny"],
      answer: "Hogwarts",
    },
    {
      question: "Who wrote the novel 'To Kill a Mockingbird'?",
      options: [
        "Harper Lee",
        "F. Scott Fitzgerald",
        "John Steinbeck",
        "Ernest Hemingway",
      ],
      answer: "Harper Lee",
    },
    {
      question: "The movie 'The Matrix' was released in which year?",
      options: ["1995", "1997", "1999", "2001"],
      answer: "1999",
    },
    {
      question: "Which actor portrayed James Bond in the film 'Skyfall'?",
      options: [
        "Sean Connery",
        "Pierce Brosnan",
        "Daniel Craig",
        "Roger Moore",
      ],
      answer: "Daniel Craig",
    },
    {
      question:
        "What is the name of the fictional newspaper where Peter Parker works?",
      options: [
        "The Daily Planet",
        "The Daily Bugle",
        "The Gotham Gazette",
        "The Central City Citizen",
      ],
      answer: "The Daily Bugle",
    },
  ],
  personalTalk: [
    {
      question:
        "Which of these is a primary component of emotional intelligence (EQ)?",
      options: [
        "High IQ",
        "Self-awareness",
        "Physical strength",
        "Technical skills",
      ],
      answer: "Self-awareness",
    },
    {
      question: "What does the 'S' in SMART goals stand for?",
      options: ["Simple", "Strategic", "Specific", "Significant"],
      answer: "Specific",
    },
    {
      question: "In communication, what is 'active listening'?",
      options: [
        "Waiting for your turn to speak",
        "Interrupting to ask questions",
        "Fully concentrating on the speaker",
        "Thinking about your reply",
      ],
      answer: "Fully concentrating on the speaker",
    },
    {
      question: "What is the 'Pomodoro Technique' used for?",
      options: [
        "Cooking pasta",
        "Time management",
        "Learning a language",
        "Financial budgeting",
      ],
      answer: "Time management",
    },
    {
      question: "What is a key aspect of a 'growth mindset'?",
      options: [
        "Believing intelligence is fixed",
        "Avoiding challenges",
        "Seeing effort as a path to mastery",
        "Ignoring feedback",
      ],
      answer: "Seeing effort as a path to mastery",
    },
    {
      question: "What is the 'Pareto Principle' also known as?",
      options: [
        "The 50/50 Rule",
        "The 80/20 Rule",
        "The Law of Attraction",
        "The Golden Rule",
      ],
      answer: "The 80/20 Rule",
    },
    {
      question:
        "What does 'networking' primarily involve in a professional context?",
      options: [
        "Fixing computer issues",
        "Building relationships",
        "Selling products",
        "Writing code",
      ],
      answer: "Building relationships",
    },
    {
      question: "What is a common symptom of burnout?",
      options: [
        "High energy levels",
        "Increased motivation",
        "Emotional exhaustion",
        "Feeling of accomplishment",
      ],
      answer: "Emotional exhaustion",
    },
    {
      question: "Which of these is a good strategy for forming a new habit?",
      options: [
        "Start with a big goal",
        "Do it inconsistently",
        "Attach it to an existing habit",
        "Keep it a secret",
      ],
      answer: "Attach it to an existing habit",
    },
    {
      question: "What is 'imposter syndrome'?",
      options: [
        "Pretending to be a doctor",
        "Feeling like a fraud despite success",
        "A fear of statues",
        "An inability to recognize faces",
      ],
      answer: "Feeling like a fraud despite success",
    },
  ],
  healthIsWealth: [
    {
      question:
        "How many hours of sleep are recommended for most adults per night?",
      options: ["4-5 hours", "6-7 hours", "7-9 hours", "10-11 hours"],
      answer: "7-9 hours",
    },
    {
      question: "Which type of exercise is best for cardiovascular health?",
      options: ["Weightlifting", "Stretching", "Aerobic exercise", "Yoga"],
      answer: "Aerobic exercise",
    },
    {
      question: "What is a common technique for managing stress and anxiety?",
      options: [
        "Ignoring the feeling",
        "Mindfulness meditation",
        "Working longer hours",
        "Drinking caffeine",
      ],
      answer: "Mindfulness meditation",
    },
    {
      question: "Which food is a good source of Omega-3 fatty acids?",
      options: ["White bread", "Salmon", "Chicken breast", "Apples"],
      answer: "Salmon",
    },
    {
      question: "Which of these is considered a 'macronutrient'?",
      options: ["Vitamin C", "Iron", "Protein", "Calcium"],
      answer: "Protein",
    },
    {
      question:
        "How much water is generally recommended for an adult to drink per day?",
      options: [
        "1-2 glasses",
        "3-4 glasses",
        "5-7 glasses",
        "8 or more glasses",
      ],
      answer: "8 or more glasses",
    },
    {
      question:
        "Which of these activities is best for building muscle strength?",
      options: ["Running", "Swimming", "Resistance training", "Cycling"],
      answer: "Resistance training",
    },
    {
      question: "Why is dietary fiber important?",
      options: [
        "It provides energy",
        "It aids in digestion",
        "It builds muscle",
        "It strengthens bones",
      ],
      answer: "It aids in digestion",
    },
    {
      question:
        "What is the main benefit of getting regular exposure to natural sunlight?",
      options: [
        "It improves your hearing",
        "It boosts Vitamin D production",
        "It cleans your skin",
        "It makes you taller",
      ],
      answer: "It boosts Vitamin D production",
    },
    {
      question: "Which of these is a whole grain food?",
      options: ["White rice", "Oatmeal", "White bread", "Pasta"],
      answer: "Oatmeal",
    },
  ],
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timerInterval;
let hintCount = 0;
let totalCoins = 0;

const API_KEY = "AIzaSyAC7ap3zvM24CYG6_QI8RSwi4QoARGMh6s";
const API_URL_GENERATE = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;

/**
.
 * @param {object} payload The data to send to the API.
 * @returns {Promise<object>} The JSON response from the API.
 */
async function callGemini(payload, retries = 3, delay = 1000) {
  try {
    const response = await fetch(API_URL_GENERATE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      if (response.status === 429 && retries > 0) {
        await new Promise((resolve) => setTimeout(resolve, delay));
        return callGemini(payload, retries - 1, delay * 2);
      }
      throw new Error(`API Error: ${response.statusText}`);
    }
    return response.json();
  } catch (error) {
    if (retries > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
      return callGemini(payload, retries - 1, delay * 2);
    }
    console.error("Failed to call Gemini API after multiple retries:", error);
    throw error;
  }
}

/**
 * Displays a message in the modal.
 * @param {string} title The title of the message.
 * @param {string} text The body text of the message.
 * @param {boolean} showButton Whether to show a close button.
 */
const showModalMessage = (title, text, showButton = true) => {
  modalContent.innerHTML = `
                <h3 class="text-xl font-bold text-slate-800 mb-4">${title}</h3>
                <p class="text-lg text-slate-600 mb-6">${text}</p>
                ${
                  showButton
                    ? `<button onclick="closeMessageModal()" class="w-full bg-slate-600 text-white font-bold py-3 rounded-lg hover:bg-slate-700 focus:outline-none focus:ring-4 focus:ring-slate-300 transition">OK</button>`
                    : ""
                }
            `;
  messageModal.classList.remove("hidden");
};

/**
 * Displays a loading spinner in the modal.
 * @param {string} text The text to display below the spinner.
 */
const showLoadingModal = (text) => {
  modalContent.innerHTML = `
                <div class="flex flex-col items-center justify-center">
                    <div class="loader mb-4"></div>
                    <p class="text-lg text-slate-600">${text}</p>
                </div>
            `;
  messageModal.classList.remove("hidden");
};

window.closeMessageModal = () => {
  messageModal.classList.add("hidden");
};

const loadCoins = () => {
  const savedCoins = localStorage.getItem("quizCoins");
  totalCoins = savedCoins ? parseInt(savedCoins) : 0;
};

const saveCoins = () => {
  localStorage.setItem("quizCoins", totalCoins);
};

const updateCoinDisplay = () => {
  coinCountEl.textContent = totalCoins;
};

const shuffleArray = (array) => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

const prepareQuiz = (questions) => {
  const numQuestions = parseInt(numQuestionsSelect.value);

  coinDisplay.classList.add("hidden");
  currentQuestionIndex = 0;
  userAnswers = new Array(Math.min(numQuestions, questions.length)).fill(null);
  currentQuestions = shuffleArray([...questions]).slice(0, numQuestions);
  hintCount = Math.floor(currentQuestions.length * 0.2);
  updateHintDisplay();

  startScreen.classList.add("hidden");
  resultsScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  totalQuestionsEl.textContent = currentQuestions.length;

  displayQuestion();
};

const updateHintDisplay = () => {
  hintCountEl.textContent = hintCount;
  if (hintCount <= 0) {
    guessIconContainer.classList.add("disabled-option");
    guessIcon.classList.remove("text-yellow-400");
    guessIcon.classList.add("text-slate-300");
  } else {
    guessIconContainer.classList.remove("disabled-option");
    guessIcon.classList.add("text-yellow-400");
    guessIcon.classList.remove("text-slate-300");
  }
};

const displayQuestion = () => {
  if (currentQuestionIndex >= currentQuestions.length) {
    showResults();
    return;
  }

  const question = currentQuestions[currentQuestionIndex];
  const userAnswer = userAnswers[currentQuestionIndex];

  currentQuestionEl.textContent = currentQuestionIndex + 1;
  questionTextEl.textContent = question.question;
  optionsContainer.innerHTML = "";

  const options = question.options;
  options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.className =
      "w-full text-left p-4 border-2 border-slate-300 rounded-lg hover:bg-slate-100 hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 transition";
    button.onclick = () => selectOption(button, option);
    optionsContainer.appendChild(button);
  });

  prevBtn.classList.toggle("hidden", currentQuestionIndex === 0);
  nextBtn.classList.toggle("hidden", !userAnswer);
  nextBtn.textContent =
    currentQuestionIndex === currentQuestions.length - 1 && userAnswer
      ? "Finish"
      : "Next";

  if (userAnswer) {
    clearInterval(timerInterval);
    timerEl.textContent = "✓";
    timerEl.style.borderColor = "#cbd5e1";
    timerEl.style.color = "#1e293b";

    Array.from(optionsContainer.children).forEach((btn) => {
      btn.classList.add("disabled-option");
      if (btn.textContent === question.answer) btn.classList.add("correct");
      if (btn.textContent === userAnswer.selected && !userAnswer.isCorrect)
        btn.classList.add("incorrect");
    });
  } else {
    startTimer();
  }
};

const startTimer = () => {
  let timeLeft = 15;
  timerEl.textContent = timeLeft;
  timerEl.style.borderColor = "#cbd5e1";
  timerEl.style.color = "#1e293b";

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 5) {
      timerEl.style.borderColor = "#f87171";
      timerEl.style.color = "#b91c1c";
    }
    if (timeLeft === 0) {
      clearInterval(timerInterval);
      handleSkippedQuestion();
    }
  }, 1000);
};

const handleSkippedQuestion = () => {
  userAnswers[currentQuestionIndex] = {
    question: currentQuestions[currentQuestionIndex].question,
    selected: "Skipped",
    correct: currentQuestions[currentQuestionIndex].answer,
    isCorrect: false,
  };
  Array.from(optionsContainer.children).forEach((btn) =>
    btn.classList.add("disabled-option")
  );
  nextBtn.classList.remove("hidden");
  if (currentQuestionIndex === currentQuestions.length - 1)
    nextBtn.textContent = "Finish";
};

const selectOption = (selectedButton, selectedOption) => {
  clearInterval(timerInterval);
  const correctAnswer = currentQuestions[currentQuestionIndex].answer;
  const isCorrect = selectedOption === correctAnswer;

  userAnswers[currentQuestionIndex] = {
    question: currentQuestions[currentQuestionIndex].question,
    selected: selectedOption,
    correct: correctAnswer,
    isCorrect: isCorrect,
  };

  Array.from(optionsContainer.children).forEach((btn) => {
    btn.classList.add("disabled-option");
    if (btn.textContent === correctAnswer) btn.classList.add("correct");
  });

  if (!isCorrect) selectedButton.classList.add("incorrect");

  nextBtn.classList.remove("hidden");
  if (currentQuestionIndex === currentQuestions.length - 1)
    nextBtn.textContent = "Finish";
};

const showNextQuestion = () => {
  currentQuestionIndex++;
  displayQuestion();
};

const showPreviousQuestion = () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    displayQuestion();
  }
};

const showResults = () => {
  quizScreen.classList.add("hidden");
  resultsScreen.classList.remove("hidden");
  clearInterval(timerInterval);

  let correctCount = 0,
    wrongCount = 0,
    skippedCount = 0;

  userAnswers.forEach((answer) => {
    if (!answer) {
      skippedCount++;
      return;
    }
    if (answer.isCorrect) correctCount++;
    else if (answer.selected === "Skipped") skippedCount++;
    else wrongCount++;
  });

  const total = currentQuestions.length;
  const percentage = total > 0 ? (correctCount / total) * 100 : 0;

  coinAwardMessageEl.classList.add("hidden");
  if (percentage >= 80) {
    totalCoins += 10;
    saveCoins();
    coinAwardMessageEl.classList.remove("hidden");
  }

  resultTotalEl.textContent = total;
  resultCorrectEl.textContent = correctCount;
  resultWrongEl.textContent = wrongCount;
  resultSkippedEl.textContent = skippedCount;

  let gradeText = "Needs Improvement";
  if (percentage >= 90) gradeText = "Outstanding! 🥳";
  else if (percentage >= 80) gradeText = "Nice! 👍";
  else if (percentage >= 70) gradeText = "Very Good! 😊";
  else if (percentage >= 60) gradeText = "Good Job! 🙂";
  gradeEl.textContent = gradeText;

  displayReview();
};

const displayReview = () => {
  reviewAnswersEl.innerHTML = "";
  currentQuestions.forEach((question, index) => {
    const answer = userAnswers[index];
    const reviewItem = document.createElement("div");
    reviewItem.className = "p-4 rounded-lg";

    let answerStatusClass,
      answerStatusText,
      explainButton = "";

    if (!answer || answer.selected === "Skipped") {
      answerStatusClass = "bg-yellow-100 border-l-4 border-yellow-500";
      answerStatusText = `<p class="text-sm text-yellow-700">You skipped this question.</p>`;
      explainButton = `<button data-index="${index}" class="explain-btn mt-2 text-sm text-indigo-600 font-semibold hover:underline">✨ Explain Answer</button>`;
    } else if (answer.isCorrect) {
      answerStatusClass = "bg-green-100 border-l-4 border-green-500";
      answerStatusText = `<p class="text-sm text-green-700">Your answer: ${answer.selected}</p>`;
    } else {
      answerStatusClass = "bg-red-100 border-l-4 border-red-500";
      answerStatusText = `<p class="text-sm text-red-700">Your answer: ${answer.selected}</p>`;
      explainButton = `<button data-index="${index}" class="explain-btn mt-2 text-sm text-indigo-600 font-semibold hover:underline">✨ Explain Answer</button>`;
    }

    reviewItem.classList.add(...answerStatusClass.split(" "));

    reviewItem.innerHTML = `
                    <p class="font-semibold text-slate-800 mb-2">${
                      index + 1
                    }. ${question.question}</p>
                    ${answerStatusText}
                    <p class="text-sm text-slate-600 mt-1">Correct answer: ${
                      question.answer
                    }</p>
                    ${explainButton}
                `;
    reviewAnswersEl.appendChild(reviewItem);
  });
};

const returnToMenu = () => {
  updateCoinDisplay();
  coinDisplay.classList.remove("hidden");
  resultsScreen.classList.add("hidden");
  quizScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
};

const quitQuiz = () => {
  clearInterval(timerInterval);
  returnToMenu();
};

const startPremiumQuiz = (category) => {
  if (totalCoins < 8) {
    showModalMessage(
      "Insufficient Balance",
      "You need at least 8 coins to play this quiz."
    );
    return;
  }
  totalCoins -= 8;
  saveCoins();
  updateCoinDisplay();
  prepareQuiz(quizData[category]);
};

startBtn.addEventListener("click", () =>
  prepareQuiz(quizData[categorySelect.value])
);
startPersonalTalkBtn.addEventListener("click", () =>
  startPremiumQuiz("personalTalk")
);
startHealthWealthBtn.addEventListener("click", () =>
  startPremiumQuiz("healthIsWealth")
);
playAgainBtn.addEventListener("click", returnToMenu);
nextBtn.addEventListener("click", showNextQuestion);
prevBtn.addEventListener("click", showPreviousQuestion);
quitBtn.addEventListener("click", quitQuiz);

guessIconContainer.addEventListener("click", () => {
  if (hintCount > 0 && !userAnswers[currentQuestionIndex]) {
    hintCount--;
    updateHintDisplay();
    showModalMessage(
      "Hint",
      `The correct answer is: <strong>${currentQuestions[currentQuestionIndex].answer}</strong>`
    );
  }
});

reviewAnswersEl.addEventListener("click", async (e) => {
  if (e.target.classList.contains("explain-btn")) {
    const index = e.target.dataset.index;
    const answerData = userAnswers[index];

    showLoadingModal("✨ Gemini is thinking...");

    let prompt;
    if (answerData.selected === "Skipped") {
      prompt = `Explain why the correct answer to the question "${answerData.question}" is "${answerData.correct}". Keep the explanation concise and easy to understand.`;
    } else {
      prompt = `Explain why the correct answer to the question "${answerData.question}" is "${answerData.correct}", especially for someone who might have incorrectly chosen "${answerData.selected}". Keep the explanation concise and easy to understand.`;
    }

    try {
      const payload = {
        contents: [{ role: "user", parts: [{ text: prompt }] }],
      };
      const result = await callGemini(payload);
      const explanation = result.candidates[0].content.parts[0].text;
      showModalMessage("✨ AI Explanation", explanation);
    } catch (error) {
      showModalMessage(
        "Error",
        "Could not get an explanation from the AI. Please try again later."
      );
    }
  }
});

generateAiQuizBtn.addEventListener("click", async () => {
  const topic = aiTopicInput.value.trim();
  if (!topic) {
    showModalMessage(
      "No Topic",
      "Please enter a topic for the AI to generate a quiz."
    );
    return;
  }

  showLoadingModal("✨ Generating your quiz...");

  const numQuestions = parseInt(numQuestionsSelect.value);
  const prompt = `Generate ${numQuestions} multiple-choice quiz questions about "${topic}". Each question must have exactly 4 options and one correct answer. Ensure the options are distinct and plausible.`;

  const payload = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          questions: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                question: { type: "STRING" },
                options: { type: "ARRAY", items: { type: "STRING" } },
                answer: { type: "STRING" },
              },
              required: ["question", "options", "answer"],
            },
          },
        },
        required: ["questions"],
      },
    },
  };

  try {
    const result = await callGemini(payload);
    const jsonText = result.candidates[0].content.parts[0].text;
    const generatedData = JSON.parse(jsonText);

    if (generatedData.questions && generatedData.questions.length > 0) {
      closeMessageModal();
      prepareQuiz(generatedData.questions);
    } else {
      throw new Error("AI returned no questions.");
    }
  } catch (error) {
    console.error("AI Quiz Generation Error:", error);
    showModalMessage(
      "Generation Failed",
      "The AI could not generate a quiz for that topic. Please try a different topic."
    );
  }
});

window.addEventListener("DOMContentLoaded", () => {
  loadCoins();
  updateCoinDisplay();
});
