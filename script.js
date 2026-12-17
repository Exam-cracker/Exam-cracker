let testQuestions = [];
let currentQuestion = 0;
let markedForReview = [];
let userAnswers = new Array(questions.length).fill(null);

let time = 600;

let timerInterval;


const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const questionNumberElement =
    document.getElementById("questionNumber");
const markReviewButton =
    document.getElementById("markReviewBtn");
const previousButton =
    document.getElementById("previousBtn");

const nextButton =
    document.getElementById("nextBtn");

const submitButton =
    document.getElementById("submitBtn");

const timerElement =
    document.getElementById("timer");

const resultElement =
    document.getElementById("result");

const questionButtonsElement =
    document.getElementById("questionButtons");
function shuffleQuestions(array) {

    let shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        let j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];

    }

    return shuffled;
}
function showQuestion() {

    const q = testQuestions[currentQuestion];
if (markedForReview[currentQuestion]) {

    markReviewButton.textContent = "Unmark Review";

} else {

    markReviewButton.textContent = "Mark for Review";
}
    questionElement.textContent =
        q.question;

    questionNumberElement.textContent =
        currentQuestion + 1;

    optionsElement.innerHTML = "";

    q.options.forEach(function(option, index) {

        const button =
            document.createElement("button");

        button.textContent = option;

        button.classList.add("option");

        if (userAnswers[currentQuestion] === index) {
            button.classList.add("selected");
        }

        button.onclick = function() {

            userAnswers[currentQuestion] = index;

            showQuestion();
        };

        optionsElement.appendChild(button);
    });


    if (currentQuestion === 0) {
        previousButton.style.display = "none";
    } else {
        previousButton.style.display = "inline-block";
    }


   if (currentQuestion === testQuestions.length - 1) {
        nextButton.style.display = "none";
    } else {
        nextButton.style.display = "inline-block";
    }
createQuestionButtons();
}


nextButton.onclick = function() {

    if (currentQuestion < testQuestions.length - 1) {

        currentQuestion++;

        showQuestion();
    }
};


previousButton.onclick = function() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();
    }
};


submitButton.onclick = function() {

    finishTest();
};


function finishTest() {

    clearInterval(timerInterval);
const navigationPanel = document.querySelector(".navigation-panel");

if (navigationPanel) {
    navigationPanel.style.display = "none";
}

    let correct = 0;
    let wrong = 0;
    let unattempted = 0;

    for (let i = 0; i < testQuestions.length; i++) {

        if (userAnswers[i] === null) {

            unattempted++;

        } else if (userAnswers[i] === testQuestions[i].answer) {

            correct++;

        } else {

            wrong++;
        }
    }


    // Marks calculation

    let marks = correct - (wrong * 0.25);


    // Make sure marks don't go below zero

    if (marks < 0) {
        marks = 0;
    }


let percentage = (marks / testQuestions.length) * 100;

let status = percentage >= 40 ? "PASS" : "FAIL";
// Save Performance History

let history = JSON.parse(localStorage.getItem("testHistory")) || [];

history.push({
    date: new Date().toLocaleString(),
    correct: correct,
    wrong: wrong,
    unattempted: unattempted,
    marks: marks.toFixed(2),
    percentage: percentage.toFixed(2),
    status: status
});

localStorage.setItem("testHistory", JSON.stringify(history));
    questionElement.textContent =
        "Test Completed!";

    optionsElement.innerHTML = "";

    previousButton.style.display = "none";

    nextButton.style.display = "none";

    submitButton.style.display = "none";

document.querySelector(".navigation-panel").style.display = "none";

    resultElement.innerHTML = `

        <div class="result-box">

            <h2>Your Result</h2>

            <p>Correct: ${correct}</p>

            <p>Wrong: ${wrong}</p>

            <p>Unattempted: ${unattempted}</p>

            <p>Marks: ${marks.toFixed(2)} / ${testQuestions.length}</p>

        </div>

<p>Percentage: ${percentage.toFixed(2)}%</p>

<div class="progress-bar">
    <div class="progress"
         style="width: ${percentage}%;">
    </div>
</div>

<h3 class="${status.toLowerCase()}">
    ${status}
</h3>
    `;
document.getElementById("restartBtn").style.display = "inline-block";
}

resultElement.innerHTML += testQuestions.map((q, index) => {

    const selected = userAnswers[index];
    const isCorrect = selected === q.answer;

    const selectedText = selected === null
        ? "Not Answered"
        : q.options[selected];

    const correctText = q.options[q.answer];

    return `
        <div class="review-item">

            <h3>Question ${index + 1}</h3>

            <p>${q.question}</p>

            <p>Your Answer: ${selectedText}</p>

            <p>Correct Answer: ${correctText}</p>

            <p class="${selected === null ? 'unanswered' : isCorrect ? 'correct' : 'wrong'}">
                ${selected === null ? 'Not Answered' : isCorrect ? 'Correct' : 'Wrong'}
            </p>

        </div>
    `;

}).join("");

function startTimer() {

    timerInterval = setInterval(function() {

        let minutes =
            Math.floor(time / 60);

        let seconds =
            time % 60;

        if (seconds < 10) {
            seconds = "0" + seconds;
        }

        timerElement.textContent =
            minutes + ":" + seconds;

        time--;

        if (time < 0) {

            clearInterval(timerInterval);

            finishTest();
        }

    }, 1000);
}


testQuestions = shuffleQuestions(questions);

userAnswers = new Array(testQuestions.length).fill(null);
markedForReview = new Array(testQuestions.length).fill(false);
currentQuestion = 0;

showQuestion();

startTimer();

function createQuestionButtons() {

    questionButtonsElement.innerHTML = "";

    for (let i = 0; i < testQuestions.length; i++) {

        const button =
            document.createElement("button");

        button.textContent = i + 1;

        button.classList.add("question-btn");


        // Answered question

        if (userAnswers[i] !== null) {

            button.classList.add("answered");
        }
if (markedForReview[i]) {
    button.classList.add("marked-review");
}

        // Current question

        // Current question

if (i === currentQuestion) {
    button.classList.add("current");
}

// Button click

button.onclick = function() {
    currentQuestion = i;
    showQuestion();
};


        questionButtonsElement.appendChild(button);
    }
}
markReviewButton.onclick = function() {

    if (markedForReview[currentQuestion]) {

        markedForReview[currentQuestion] = false;

        markReviewButton.textContent = "Mark for Review";

    } else {

        markedForReview[currentQuestion] = true;

        markReviewButton.textContent = "Unmark Review";
    }

    createQuestionButtons();
};
document.getElementById("historyButton").onclick = function () {

    let history = JSON.parse(localStorage.getItem("testHistory")) || [];

    let historyList = document.getElementById("historyList");

    document.getElementById("historySection").style.display = "block";

    if (history.length === 0) {
        historyList.innerHTML = "<p>No Test History Found!</p>";
        return;
    }

    historyList.innerHTML = history.map((test, index) => `
        <div class="result-box">
            <h3>Test ${index + 1}</h3>
            <p>Date: ${test.date}</p>
            <p>Correct: ${test.correct}</p>
            <p>Wrong: ${test.wrong}</p>
            <p>Unattempted: ${test.unattempted}</p>
            <p>Marks: ${test.marks}</p>
            <p>Percentage: ${test.percentage}%</p>
            <p>Status: ${test.status}</p>
        </div>
    `).join("");
};
function startNewTest() {

    clearInterval(timerInterval);

    time = 600;

    timerElement.textContent = "10:00";

    testQuestions = shuffleQuestions(questions);

    userAnswers = new Array(testQuestions.length).fill(null);

    currentQuestion = 0;

    resultElement.innerHTML = "";

    document.getElementById("restartBtn").style.display = "none";

    document.querySelector(".navigation-panel").style.display = "block";

    previousButton.style.display = "inline-block";

    nextButton.style.display = "inline-block";

    submitButton.style.display = "inline-block";

    showQuestion();

    createQuestionButtons();

    startTimer();
}
document.getElementById("restartBtn").onclick = startNewTest;
