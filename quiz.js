
const quizQuestions = [
    { question: "What is the capital of India?", answer: "delhi" },
    { question: "Which language is used to style a webpage? (HTML / CSS / Python)", answer: "css" },
    { question: "What does HTML stand for? Answer in one word: Hypertext / Markup / Language - Type 'hypertext'", answer: "hypertext" },
    { question: "Which tag is used for heading in HTML? (h1 / p / div)", answer: "h1" },
    { question: "What is 5 + 3?", answer: "8" },
    { question: "Which company made JavaScript? Answer: Netscape / Google / Microsoft", answer: "netscape" }
];

function runQuiz() {
    let score = 0;
    for (let i = 0; i < quizQuestions.length; i++) {
        
        
        let userAnswer = prompt("Q" + (i + 1) + ": " + quizQuestions[i].question);

        
        if (userAnswer === null) {
            alert("Quiz Cancelled!");
            return;
        }

        
        userAnswer = userAnswer.toLowerCase().trim();

        
        if (userAnswer === quizQuestions[i].answer) {
            score++; 
            alert("Correct! ✅ Your score: " + score);
        } else {
            alert("Wrong! ❌ Correct answer is: " + quizQuestions[i].answer);
        }
    }

    
    alert("Quiz Over! Rohit, Your Final Score: " + score + " / " + quizQuestions.length);
}


runQuiz();