// UI ELEMENTS
const startBtn = document.getElementById("startBtn");
const startPanel = document.getElementById("startPanel");

const arena = document.getElementById("arena");
const scenarioTitle = document.getElementById("scenarioTitle");
const scenarioText = document.getElementById("scenarioText");

const choice1 = document.getElementById("choice1");
const choice2 = document.getElementById("choice2");

const timerText = document.getElementById("timerText");
const timerRing = document.getElementById("timerRing");

const resultScreen = document.getElementById("resultScreen");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const nextRoundBtn = document.getElementById("nextRoundBtn");

// GAME STATE
let round = 1;
let score = 0;
let timeLimit = 10;
let timerInterval;
let circumference = 326; // SVG ring length

// SCENARIO BANK
const scenarios = [
    {
        title: "A Fire Breaks Out",
        text: "You're in a crowded mall when a fire erupts. Do you: ",
        options: [
            { text: "Guide people calmly to exits", score: 10 },
            { text: "Sprint out immediately", score: 3 }
        ]
    },
    {
        title: "Business Deal",
        text: "A partner offers you a deal with high reward but unclear ethics. Do you:",
        options: [
            { text: "Proceed and hope for the best", score: 4 },
            { text: "Decline to avoid long-term risks", score: 10 }
        ]
    },
    {
        title: "Medical Emergency",
        text: "A person collapses. No medics nearby. Do you:",
        options: [
            { text: "Call for help & start CPR", score: 10 },
            { text: "Wait for someone more experienced", score: 2 }
        ]
    }
];

// Start Game
startBtn.addEventListener("click", () => {
    startPanel.classList.add("hidden");
    arena.classList.remove("hidden");
    startRound();
});

// Core round logic
function startRound() {
    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];

    scenarioTitle.textContent = scenario.title;
    scenarioText.textContent = scenario.text;

    choice1.textContent = scenario.options[0].text;
    choice2.textContent = scenario.options[1].text;

    choice1.onclick = () => endRound(scenario.options[0].score);
    choice2.onclick = () => endRound(scenario.options[1].score);

    animateScenario();
    startTimer(timeLimit);
}

function animateScenario() {
    gsap.from(".scenario-card", { opacity: 0, y: 40, duration: 0.6 });
    gsap.from(".choice-btn", { opacity: 0, y: 20, stagger: 0.1, duration: 0.5 });
}

// TIMER
function startTimer(seconds) {
    let timeLeft = seconds;

    timerText.textContent = timeLeft;
    timerRing.style.strokeDashoffset = 0;

    timerInterval = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;

        let offset = circumference - (timeLeft / seconds) * circumference;
        timerRing.style.strokeDashoffset = offset;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endRound(0);
        }
    }, 1000);
}

// END ROUND
function endRound(points) {
    clearInterval(timerInterval);

    score += points;

    arena.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    resultTitle.textContent = points > 5 ? "Smart Move!" : "Risky Choice!";
    resultMessage.textContent = `You earned ${points} points. Total Score: ${score}`;
}

// NEXT ROUND
nextRoundBtn.onclick = () => {
    resultScreen.classList.add("hidden");
    arena.classList.remove("hidden");
    startRound();
};
