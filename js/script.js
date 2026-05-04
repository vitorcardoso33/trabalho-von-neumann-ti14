// Menu mobile com acessibilidade básica.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// Anima os blocos quando entram na tela.
const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
});

// Quiz interativo.
const questions = [
    {
        title: "Em que cidade John von Neumann nasceu?",
        answers: ["Budapeste", "Berlim", "Princeton", "Viena"],
        correct: 0
    },
    {
        title: "Qual ideia é central na Arquitetura de Von Neumann?",
        answers: [
            "Separar completamente dados e programas em máquinas diferentes",
            "Armazenar dados e instruções na mesma memória",
            "Usar apenas cartões perfurados sem memória interna",
            "Executar programas somente por circuitos fixos"
        ],
        correct: 1
    },
    {
        title: "Qual área foi fortemente influenciada por von Neumann e Oskar Morgenstern?",
        answers: ["Botânica", "Teoria dos jogos", "Arqueologia", "Linguística histórica"],
        correct: 1
    },
    {
        title: "Qual relatório de 1945 ficou associado ao conceito de programa armazenado?",
        answers: ["Relatório do EDVAC", "Manifesto TCP/IP", "Manual do ENIAC II", "Tratado de Bletchley"],
        correct: 0
    }
];

const questionTitle = document.getElementById("question-title");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("next-question");
const questionCounter = document.getElementById("question-counter");
const scoreLabel = document.getElementById("score");

let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;

function renderQuestion() {
    const question = questions[currentQuestion];
    answered = false;

    questionTitle.textContent = question.title;
    questionCounter.textContent = `Pergunta ${currentQuestion + 1} de ${questions.length}`;
    scoreLabel.textContent = `Pontuação: ${score}`;
    feedback.textContent = "";
    feedback.className = "feedback";
    nextButton.classList.remove("visible");
    answersContainer.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.type = "button";
        button.textContent = answer;
        button.addEventListener("click", () => checkAnswer(index));
        answersContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex) {
    if (answered) {
        return;
    }

    const question = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");
    answered = true;

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === question.correct) {
        score += 1;
        feedback.textContent = "Acertou! Excelente.";
        feedback.classList.add("success");
    } else {
        buttons[selectedIndex].classList.add("wrong");
        feedback.textContent = "Errou. A resposta correta ficou destacada em verde.";
        feedback.classList.add("error");
    }

    scoreLabel.textContent = `Pontuação: ${score}`;
    nextButton.textContent = currentQuestion === questions.length - 1 ? "Ver resultado" : "Próxima pergunta";
    nextButton.classList.add("visible");
}

nextButton.addEventListener("click", () => {
    if (quizFinished) {
        currentQuestion = 0;
        score = 0;
        quizFinished = false;
        renderQuestion();
        return;
    }

    if (currentQuestion < questions.length - 1) {
        currentQuestion += 1;
        renderQuestion();
        return;
    }

    questionTitle.textContent = "Resultado final";
    answersContainer.innerHTML = "";
    questionCounter.textContent = "Quiz concluído";
    feedback.className = "feedback success";
    feedback.textContent = `Você fez ${score} de ${questions.length} ponto(s).`;
    nextButton.textContent = "Refazer quiz";
    quizFinished = true;
});

renderQuestion();
