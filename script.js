const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const timerEl = document.getElementById("time-left");
const nextBtn = document.getElementById("next-btn");
const previousBtn=document.getElementById("previous-btn");
const lineProgress=document.querySelector(".line-progress");
const timercontainer=document.querySelector(".timer-container");
const mainContainer=document.querySelector(".main-container");

let questions = [
  {
    question: "Which language runs in a web browser?",
    image:"ASSETS/question-1-image.jpeg",
    options: ["Java", "C", "Python", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    image:"ASSETS/quesion-2-image.jpg",
    options: ["Colorful Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Creative Style Sheets"],
    correct: "Cascading Style Sheets"
  },
  {
    question: "Which HTML tag is used to define an internal stylesheet?",
    image:"ASSETS/question-3-image.jpeg",
    options: ["<script>", "<css>", "<style>", "<design>"],
    correct: "<style>"
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Google", "Microsoft", "Apple"],
    correct: "Netscape"
  },
  {
  question: "Which HTML attribute is used to define inline styles?",
  image:"ASSETS/question-5-image.webp",
  options: ["class", "font", "style", "styles"],
  correct: "style"
  },
  {
  question: "Which CSS property controls the text size?",
  options: ["font-style", "text-size", "font-size", "text-style"],
  correct: "font-size"
  },
  {
  question: "Inside which HTML element do we put JavaScript code?",
  options: ["<js>", "<javascript>", "<script>", "<code>"],
  correct: "<script>"
  },
  {
  question: "Which symbol is used for comments in JavaScript?",
  options: ["<!-- comment -->", "// comment", "# comment", "** comment **"],
  correct: "// comment"
  },
  {
  question: "Which CSS property is used to change the background color?",
  options: ["bgcolor", "background-color", "color", "background"],
  correct: "background-color"
  },
  {
  question: "How do you write 'Hello World' in an alert box in JavaScript?",
  options: ["alertBox('Hello World');", "msg('Hello World');", "alert('Hello World');", "prompt('Hello World');"],
  correct: "alert('Hello World');"
  }

];

let currentIndex = 0;
let score = 0;

// CIRCULAR TIMER SETUP
const circle = document.querySelector(".progress-ring__circle");
const radius = 54;
const circumference = 2 * Math.PI * radius;
circle.style.strokeDasharray = circumference;
circle.style.strokeDashoffset = 0;

let totalTime = 10;
let timeLeft = totalTime;
let countdown;

// Start the circular timer
function startCircularTimer() {
  timeLeft = totalTime;
  updateTimerDisplay();
  clearInterval(countdown);

  countdown = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(countdown);
      nextQuestion();
    }
  }, 1000);
}

// Update timer circle and number
function updateTimerDisplay() {
  timerEl.textContent = timeLeft;
  const offset = circumference - (timeLeft / totalTime) * circumference;
  circle.style.strokeDashoffset = offset;
}

// Show question
function showQuestion() {
  clearInterval(countdown);
  timeLeft = totalTime;
  startCircularTimer();

  const current = questions[currentIndex];
  let imgHTML = current.image ? `<img src="${current.image}" alt="question image" class="question-image">` : "";
  questionContainer.innerHTML = `
  ${imgHTML}
  <h3>${currentIndex + 1}. ${current.question}</h3>
`;

  console.log(currentIndex+1);
  console.log(current.question)
  optionsContainer.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.classList.add("option-btn");
    btn.onclick = () => checkAnswer(btn, option, current.correct);
    optionsContainer.appendChild(btn);
  });
}
let nextTimeout; 
// Check answer
function checkAnswer(selectedBtn, selected, correct) {
  clearInterval(nextTimeout);  //stop any pending nextQuestion
  clearInterval(countdown);
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(btn => (btn.disabled = true));

  if (selected === correct) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
    allBtns.forEach(btn => {
      if (btn.textContent === correct) btn.classList.add("correct");
    });
  }
  // Store timeout ID so we can cancel it later if Next is clicked
  nextTimeout=setTimeout(nextQuestion, 1500);
}

// Move to next question or show result
function nextQuestion() {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// Show final result
function showResult() {
  clearInterval(countdown);
  let ResultHTML = `<h2 class="result-heading>Quiz Finished!</h2>
  <p class="score-text">Your Score: ${score} / ${questions.length}</p>`;

  if (score>5){
       ResultHTML+=`<h2 class="Great-job-text" style="color:green" >Great JOB</h2>
       <p class="message-text">You really nailed it! Keep up the great work </p>`
       
    // BOOM! Confetti effect
    confetti({
      particleCount: 200,     // number of confetti
      spread: 100,            // how wide it spreads
      origin: { y: 0.6 }      // where it starts
    });
  }
  else{
    ResultHTML+=`<h2 class="keep-practising-text" style="color:red"> keep practising</h2>
     <p class="message-text">Dont worry, youll get better with a little more effort </p`
  }
  questionContainer.innerHTML=ResultHTML;
  optionsContainer.innerHTML = "";
  mainContainer.removeChild(timercontainer);
  nextBtn.style.display = "none";
  previousBtn.style.display="none";
}

nextBtn.onclick = () => {
  clearInterval(countdown); // stop the timer first
  clearInterval(nextTimeout);  //stop pending next Question
  nextQuestion();
};


// Start quiz
showQuestion();
