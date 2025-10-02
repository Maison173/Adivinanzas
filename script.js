const riddles = [
        {
            question: "Tengo ciudades, pero no casas; tengo montañas, pero no árboles; y tengo agua, pero no peces. ¿Qué soy?",
          answer: "mapa",
    
        },
        {
        
            question: "Si me tienes, quieres compartirme. Si me compartes, ya no me tienes. ¿Qué soy?",
          answer: "secreto",
        },
        {
    
            question: "Avanzo sin piernas, me muevo sin aire, y para el resto, no tengo boca. ¿Qué soy?",
          answer: "tiempo",
    
        },
        {
        
            question: "Ni de día ni de noche, mi vela puede dar luz. Pero cuando sopla el viento, navego con plenitud.",
          answer: "barco",
        },
        {
         question: "En mí se mueren los ríos, y en mí nacen las nubes. Soy muy breve en el nombre, tres letras nomás.",
          answer: "mar",
        },
        {
        
            question: "",
          answer: "barco",
        }
      ];

let currentRiddles;
let correctAnswer = 0;

function loadNewRiddle() {
    currentRiddles = riddles[Math.floor(Math.random() * riddles.length)]
    const riddlesElement = document.getElementById("riddles");
    if (riddlesElement) riddlesElement.textContent = currentRiddles.question;
    const input = document.getElementById("answer-input");
    if (input) {
        input.value = "";
        input.focus();
    }
    const result = document.getElementById("result")
    if (result) result.textContent = "";
}

document.addEventListener("DOMContentLoaded", function () {
    loadNewRiddle();
    const input = document.getElementById("answer-input");
    if (input) {
        input.addEventListener('keydown', function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                checkAnswer();
            }
        });
    }
});

function checkAnswer() {
    const inputElement = document.getElementById("answer-input");
    if (!inputElement) return;
    const raw = inputElement.value || "";
    const userAnswer = raw.trim().toLowerCase();
    const resultElement = document.getElementById("result");

    if (!currentRiddles) {
        if (resultElement) {
            resultElement.textContent = "a sido hack salte de la pagina";
            resultElement.style.color = "orange";
        }
        return;
    }

    if (!userAnswer) {
        if (resultElement) {
            resultElement.textContent = "pon la repuesta ";
            resultElement.style.color = "orange";
        }
        return;
    }

    if (userAnswer === currentRiddles.answer.toLowerCase()) {
        if (resultElement) {
            resultElement.textContent = "Correcto!!";
            resultElement.style.color = "green";
        }
        correctAnswer++;
        const scoreElement = document.getElementById("correctCount");
        if (scoreElement) scoreElement.textContent = String(correctAnswer);
        setTimeout(loadNewRiddle, 500);
    } else {
        if (resultElement) {
            resultElement.textContent = "Intentalo de nuevo";
            resultElement.style.color = "red";
        }
        inputElement.focus();
    }
}