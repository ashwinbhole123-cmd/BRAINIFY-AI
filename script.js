// =================================
// FILE UPLOAD
// =================================

const fileInput = document.getElementById("fileInput");

if (fileInput) {

    fileInput.addEventListener("change", function () {

        const file = this.files[0];
        const fileName = document.getElementById("fileName");

        if (file) {

            fileName.innerHTML =
                `<i class="fa-solid fa-file-circle-check"></i>
                Selected: ${file.name}`;

        } else {

            fileName.innerHTML = "";

        }

    });

}


// =================================
// YOUTUBE LINK
// =================================

function addYoutube() {

    const link = document.getElementById("youtubeLink").value.trim();

    const message = document.getElementById("uploadMessage");

    if (link === "") {

        message.innerText = "Please enter a YouTube link.";
        return;

    }

    if (!/(youtube\.com|youtu\.be)/i.test(link)) {

        message.innerText = "Please enter a valid YouTube URL.";
        return;

    }

    message.innerHTML =
        "✔ YouTube link added successfully!";

}


// =================================
function generateMaterial() {

    const youtubeLink = document.getElementById("youtubeLink").value.trim();
    const message = document.getElementById("uploadMessage");

    if (!youtubeLink) {
        message.textContent = "Please enter a YouTube link!";
        return;
    }

    const videoPattern = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|live\/|shorts\/|embed\/)|youtu\.be\/)[\w-]{11}/;

    if (!videoPattern.test(youtubeLink)) {
        message.textContent = "Please enter a valid YouTube link!";
        return;
    }

    message.textContent = "✨ Generating your study notes...";

    setTimeout(function () {

        document.getElementById("studyResults").style.display = "grid";

        document.getElementById("aiNotes").innerHTML = `
            <h4>Introduction</h4>
            <p>This is a demo introduction based on your submitted YouTube link.</p>

            <h4>Key Concepts</h4>
            <ul>
                <li>Understanding the basic concepts.</li>
                <li>Learning important definitions.</li>
                <li>Exploring key topics.</li>
                <li>Understanding practical applications.</li>
            </ul>
        `;

        document.getElementById("importantPoints").innerHTML = `
            <ul>
                <li>Understand the main topic.</li>
                <li>Remember important definitions.</li>
                <li>Revise the key concepts.</li>
                <li>Practice what you have learned.</li>
            </ul>
        `;

        document.getElementById("aiFlashcards").innerHTML = `
            <p><b>Q:</b> What is the main concept?</p>
            <p><b>A:</b> Review the fundamental ideas of the topic.</p>
            <hr>
            <p><b>Q:</b> Why is this topic important?</p>
            <p><b>A:</b> It helps build subject understanding.</p>
        `;

        document.getElementById("aiQuiz").innerHTML = `
            <p><b>Q1.</b> What is the first step in learning a topic?</p>
            <p>A. Understanding the basics</p>
            <p>B. Skipping concepts</p>
            <p>C. Avoiding revision</p>
            <p><b>Correct Answer:</b> A. Understanding the basics</p>
        `;

        message.textContent = "✅ Demo study material generated successfully!";

    }, 1500);
}

// =================================
// DASHBOARD DEMO
// =================================

function showDemo(feature) {

    const output = document.getElementById("demoOutput");

    const demoContent = {

        "Smart Notes": `
            <h3>📝 AI Smart Notes</h3>
            <p>Your smart notes workspace is ready.</p>
            <p>AI-generated notes will be available after backend integration.</p>
        `,

        "Flashcards": `
            <h3>🎴 AI Flashcards</h3>
            <p>Your flashcards workspace is ready.</p>
            <p>Interactive flashcards will be available soon.</p>
        `,

        "AI Study Chat": `
            <h3>💬 AI Study Chat</h3>
            <p>Your AI chat workspace is ready.</p>
            <p>AI-powered conversations will be available soon.</p>
        `

    };


    output.innerHTML = demoContent[feature] ||
        `<h3>${feature}</h3><p>Coming Soon!</p>`;

    output.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// =================================
// INTERACTIVE MCQ QUIZ
// =================================

const quizQuestions = [

    {
        question: "What is the brain of a computer called?",

        options: [
            "Monitor",
            "CPU",
            "Keyboard",
            "Mouse"
        ],

        answer: 1
    },


    {
        question: "Which language is used to structure web pages?",

        options: [
            "Python",
            "Java",
            "HTML",
            "C++"
        ],

        answer: 2
    },


    {
        question: "What does AI stand for?",

        options: [
            "Automatic Internet",
            "Artificial Intelligence",
            "Advanced Information",
            "Applied Internet"
        ],

        answer: 1
    },


    {
        question: "Which planet is known as the Red Planet?",

        options: [
            "Earth",
            "Venus",
            "Mars",
            "Jupiter"
        ],

        answer: 2
    },


    {
        question: "Which one is a JavaScript data type?",

        options: [
            "Boolean",
            "Website",
            "Browser",
            "Monitor"
        ],

        answer: 0
    }

];


let currentQuestion = 0;

let quizScore = 0;

let answered = false;


// LOAD QUESTION

function loadQuestion() {

    const questionElement = document.getElementById("question");

    if (!questionElement) return;

    answered = false;

    const question = quizQuestions[currentQuestion];


    questionElement.innerText = question.question;


    document.getElementById("questionNumber").innerText =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;


    document.getElementById("scoreDisplay").innerText =
        `Score: ${quizScore}`;


    document.getElementById("progress").style.width =
        `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;


    document.getElementById("feedback").innerText = "";


    document.getElementById("nextButton").disabled = true;

    document.getElementById("nextButton").style.display = "inline-block";


    document.getElementById("quizResult").innerHTML = "";


    const optionsContainer = document.getElementById("options");

    optionsContainer.innerHTML = "";


    question.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.innerText = option;

        button.onclick = function () {

            checkAnswer(index, button);

        };

        optionsContainer.appendChild(button);

    });

}


// CHECK ANSWER

function checkAnswer(selected, button) {

    if (answered) return;

    answered = true;


    const question = quizQuestions[currentQuestion];

    const buttons = document.querySelectorAll(".option-btn");


    buttons.forEach(btn => {

        btn.disabled = true;

    });


    if (selected === question.answer) {

        quizScore++;

        button.classList.add("correct");

        document.getElementById("feedback").innerText =
            "🎉 Correct Answer! Well done!";

        document.getElementById("feedback").style.color =
            "#22c55e";

    } else {

        button.classList.add("wrong");

        buttons[question.answer].classList.add("correct");

        document.getElementById("feedback").innerText =
            "❌ Incorrect! The correct answer is " +
            question.options[question.answer];

        document.getElementById("feedback").style.color =
            "#f87171";

    }


    document.getElementById("scoreDisplay").innerText =
        `Score: ${quizScore}`;


    document.getElementById("nextButton").disabled = false;

}


// NEXT QUESTION

function nextQuestion() {

    currentQuestion++;


    if (currentQuestion < quizQuestions.length) {

        loadQuestion();

    } else {

        showQuizResult();

    }

}


// SHOW QUIZ RESULT

function showQuizResult() {

    document.getElementById("question").innerText =
        "Quiz Completed! 🎉";


    document.getElementById("options").innerHTML = "";


    document.getElementById("feedback").innerText = "";


    document.getElementById("questionNumber").innerText =
        "Completed";


    document.getElementById("progress").style.width = "100%";


    document.getElementById("nextButton").style.display = "none";


    document.getElementById("quizResult").innerHTML = `

        <h2>Your Score: ${quizScore}/${quizQuestions.length}</h2>

        <p>
            ${
                quizScore === quizQuestions.length
                ? "Excellent! Perfect Score! 🏆"
                : "Great effort! Keep Practicing! 🌟"
            }
        </p>

        <button id="restartButton" onclick="restartQuiz()">
            🔄 Restart Quiz
        </button>

    `;

}


// RESTART QUIZ

function restartQuiz() {

    currentQuestion = 0;

    quizScore = 0;

    answered = false;

    loadQuestion();

}


// INITIALIZE QUIZ

if (document.getElementById("question")) {

    loadQuestion();

}
function processYoutubeOnly() {
    const url = document.getElementById("ytOnlyUrl").value.trim();

    const valid = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)[\w-]+/.test(url);

    if (!valid) {
        document.getElementById("ytOnlyMessage").textContent =
            "Please enter a valid YouTube link.";
        return;
    }

    document.getElementById("ytOnlyMessage").textContent =
        "YouTube link added successfully!";
}

function generateYoutubeOnly() {
    const url = document.getElementById("ytOnlyUrl").value.trim();

    if (!url) {
        document.getElementById("ytOnlyMessage").textContent =
            "First paste a YouTube link!";
        return;
    }

    processYoutubeOnly();

    if (document.getElementById("ytOnlyMessage").textContent.includes("successfully")) {
        alert("Link received! Actual AI study material generation requires backend integration.");
    }
}