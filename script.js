
// Load saved flashcards or use default questions
let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS stands for Cascading Style Sheets."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript makes websites interactive."
    }
];

// Save flashcards in browser storage
function saveCards() {
    localStorage.setItem("flashcards", JSON.stringify(flashcards));
}

// Display current flashcard
function displayCard() {
    document.getElementById("question").innerText =
        flashcards[currentCard].question;

    document.getElementById("answer").innerText =
        flashcards[currentCard].answer;

    document.getElementById("answer").style.display = "none";

    document.getElementById("cardCounter").innerText =
    `Card ${currentCard + 1} of ${flashcards.length}`;
}

let currentCard = 0;

// Show answer
function showAnswer() {
    document.getElementById("answer").style.display = "block";
}

// Next card
function nextCard() {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
}

// Previous card
function previousCard() {
    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
}

// Add new flashcard
function addCard() {
    let question = document.getElementById("newQuestion").value.trim();
    let answer = document.getElementById("newAnswer").value.trim();

    if (question === "" || answer === "") {
        alert("Please enter both question and answer!");
        return;
    }

    flashcards.push({ question, answer });

    saveCards();

    document.getElementById("newQuestion").value = "";
    document.getElementById("newAnswer").value = "";

    currentCard = flashcards.length - 1;
    displayCard();

    alert("Flashcard added successfully!");
}

// Edit flashcard
function editCard() {
    let newQuestion = prompt("Enter new question:",
        flashcards[currentCard].question);

    if (newQuestion === null || newQuestion.trim() === "") return;

    let newAnswer = prompt("Enter new answer:",
        flashcards[currentCard].answer);

    if (newAnswer === null || newAnswer.trim() === "") return;

    flashcards[currentCard].question = newQuestion.trim();
    flashcards[currentCard].answer = newAnswer.trim();

    saveCards();
    displayCard();

    alert("Flashcard updated successfully!");
}

// Delete flashcard
function deleteCard() {
    if (flashcards.length === 1) {
        alert("At least one flashcard is required!");
        return;
    }

    if (confirm("Are you sure you want to delete this flashcard?")) {
        flashcards.splice(currentCard, 1);

        saveCards();

        if (currentCard >= flashcards.length) {
            currentCard = flashcards.length - 1;
        }

        displayCard();
        alert("Flashcard deleted successfully!");
    }
}

// Display first card
displayCard();

// Reset flashcards to default questions
function resetCards() {
    if (confirm("Are you sure you want to reset all flashcards?")) {

        flashcards = [
            {
                question: "What is HTML?",
                answer: "HTML stands for HyperText Markup Language."
            },
            {
                question: "What is CSS?",
                answer: "CSS stands for Cascading Style Sheets."
            },
            {
                question: "What is JavaScript?",
                answer: "JavaScript makes websites interactive."
            }
        ];

        currentCard = 0;

        score = 0;
        answeredCards = [];

        document.getElementById("score").innerText = "Score: 0";

        saveCards();
        displayCard();

        alert("Flashcards reset successfully!");
    }
}

// Quiz score
let score = 0;

// Track answered flashcards
let answeredCards = [];

function markAnswer(isCorrect) {

    if (answeredCards.includes(currentCard)) {
        alert("You have already answered this card!");
        return;
    }

    if (isCorrect) {
        score++;
    }

    answeredCards.push(currentCard);

    document.getElementById("score").innerText =
        "Score: " + score;

    let progress = (answeredCards.length / flashcards.length) * 100;

    document.getElementById("progress").innerText =
    "Progress: " + progress + "%";

    if (answeredCards.length === flashcards.length) {
    alert("Congratulations! You have completed all flashcards.");
}
}