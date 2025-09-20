var quiz = [
    {
        quizQuestion: "What is your Name?",
        quizOption: ["Khalid", "Daniyal", "Moheeb", "Ahmed"],
        correctAnswer: "Khalid"
    },
    {
        quizQuestion: "What is your Age?",
        quizOption: ["22", "25", "17", "20"],
        correctAnswer: "17"
    },
    {
        quizQuestion: "What is your Nationality?",
        quizOption: ["Hindustani", "Pakistani", "Afghani", "Irani"],
        correctAnswer: "Pakistani"
    },
    {
        quizQuestion: "What is your Fovourite Dish?",
        quizOption: ["Biryani", "Qorma", "Daal", "Karahi"],
        correctAnswer: "Biryani"
    },
    {
        quizQuestion: "Where is your Live?",
        quizOption: ["india", "Pakistan", "Afghan", "Iran"],
        correctAnswer: "Pakistan"
    },
    {
        quizQuestion: "How many hours are there in a day?",
        quizOption: ["12", "15", "24", "48"],
        correctAnswer: "24"
    },
    {
        quizQuestion: "How many Days in a week?",
        quizOption: ["7", "10", "14", "24"],
        correctAnswer: "7"
    },
    {
        quizQuestion: "How much is your education?",
        quizOption: ["Matric", "Inter", "Secondary", "Primary"],
        correctAnswer: "Matric"
    },
    {
        quizQuestion: "What is the Capital of Pakistan?",
        quizOption: ["Karachi", "Islamabad", "Pishawar", "Quetta"],
        correctAnswer: "Islamabad"
    },
    {
        quizQuestion: "Which Language do you Speak?",
        quizOption: ["Urdu", "Pashto", "English", "Sindhi"],
        correctAnswer: "Urdu"
    }
]

var question = document.getElementById("question")
var option = document.getElementById("options")
var showScore = document.getElementById("score")
var gotoNextBTN = document.getElementById("gotoNext-btn")
var finishBTN = document.getElementById("finish-btn")
var module = document.getElementById("module")
var wrongANS = document.getElementById("wrong-ans")
var correctANS = document.getElementById("correct-ans")
var percentage = document.getElementById("percentage")
var percentBox = document.getElementById("percent-box2")
var restartBTN = document.getElementById("restart-btn")
var moduleHeading = document.getElementById("module-heading")
var wrongAnsPoint = 0
var correctAnsPoint = 0
var score = 0 

var questionNumber = 0



function renderQuestion() {
    question.innerHTML = quiz[questionNumber].quizQuestion
    option.innerHTML = ""
    for (i = 0; i < quiz[questionNumber].quizOption.length; i++) {
        option.innerHTML += `<li class="non-active" onclick="checkOption(event)">${quiz[questionNumber].quizOption[i]}</li>`
    }
    gotoNextBTN.disabled = true
}
renderQuestion()

function gotoNext() {
    questionNumber++
    renderQuestion()
    showScore.innerHTML = score
    if (questionNumber > 0){
        restartBTN.style.display="inline-block"

    }
    if (questionNumber === 9) {
        gotoNextBTN.style.display = "none"
        restartBTN.style.display="none"
        finishBTN.disabled = true
        finishBTN.style.display = "inline-block"
    }
}

function checkOption(event) {

    for (var i = 0; i < option.children.length; i++) {
        option.children[i].classList.remove("active-class")
    }
    event.target.classList.add("active-class")

    if (event.target.innerHTML === quiz[questionNumber].correctAnswer) {
        correctAnsPoint += 1
        score = (correctAnsPoint /  10 * 100)
    } else  {
        wrongAnsPoint += 1
    }
    if (score <= 40) {
        percentBox.style.backgroundColor = "red"
        moduleHeading.innerHTML = "You are Failed! Try Again"
    } else{
        percentBox.style.backgroundColor = "green"
        moduleHeading.innerHTML = "Welldone! You are Pass"
    }
    
    gotoNextBTN.disabled = false
    finishBTN.disabled = false
}
function finishQuiz() {
    module.style.display = "grid"
    restartBTN.style.display="inline-block"
    percentBox.style.width = score + "%"
    
    percentage.innerText = score + "%"
    correctANS.innerText = correctAnsPoint
    wrongANS.innerText = wrongAnsPoint
}
function restartQuiz() {
    module.style.display = "none"
    questionNumber = 0;
    correctAnsPoint = 0;
    wrongAnsPoint = 0;
    score = 0;
    
    gotoNextBTN.style.display = "inline-block";
    finishBTN.style.display = "none";
    restartBTN.style.display = "none"; 
    
    renderQuestion();  
}
