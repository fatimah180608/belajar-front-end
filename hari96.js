const questions = [
    {
        question: "Apa kepanjangan HTML?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language"],
        answer: 0
    },
    {
        question: "CSS digunakan untuk?",
        options: ["Database", "Styling"],
        answer: 1
    }
];

let currentQ = 0;
let score = 0;

function showQuestion() {
    const q = questions[currentQ];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = q.options.map((opt, i) =>
        `<button onclick="checkAnswer(${i})">${opt}</button>`
    ).join("");
}

function checkAnswer(selected) {
    if (selected === questions[currentQ].answer) score++;
    currentQ++;
    if (currentQ < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}