import React, { Component } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TestQuestion from "./components/TestQuestion";
import StartQuiz from "./components/StartQuiz";
import QuizResults from "./components/QuizResults";

export default class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            isQuizStarted: false,
            questionNumber: 0,
            answers: [],
            showResults: false
        }
        this.StartQuiz = this.StartQuiz.bind(this)
        this.nextQuestion = this.nextQuestion.bind(this)
        this.prevQuestion = this.prevQuestion.bind(this)
        this.StopQuiz = this.StopQuiz.bind(this)
        this.tryAgain = this.tryAgain.bind(this)
    }

    quiz1 = {
        name: "Capitals",
        description: "Guess the capital of the country",
        questions: [
            {
                question: 1,
                questionText: "What is the capital of Spain?",
                answers: ["Barcelona", "Madrid", "Salvador", "Rome"],
                correctAnswer: "Madrid"
            },
            {
                question: 2,
                questionText: "What is the capital of France?",
                answers: ["Lyon", "Paris", "Marseille", "Nice"],
                correctAnswer: "Paris"
            },
            {
                question: 3,
                questionText: "What is the capital of Germany?",
                answers: ["Munich", "Hamburg", "Berlin", "Frankfurt"],
                correctAnswer: "Berlin"
            },
            {
                question: 4,
                questionText: "What is the capital of Italy?",
                answers: ["Venice", "Milan", "Naples", "Rome"],
                correctAnswer: "Rome"
            },
            {
                question: 5,
                questionText: "What is the capital of Japan?",
                answers: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"],
                correctAnswer: "Tokyo"
            },
            {
                question: 6,
                questionText: "What is the capital of Canada?",
                answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
                correctAnswer: "Ottawa"
            },
            {
                question: 7,
                questionText: "What is the capital of Australia?",
                answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
                correctAnswer: "Canberra"
            },
            {
                question: 8,
                questionText: "What is the capital of Brazil?",
                answers: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"],
                correctAnswer: "Brasília"
            },
            {
                question: 9,
                questionText: "What is the capital of Ukraine?",
                answers: ["Lviv", "Odesa", "Kharkiv", "Kyiv"],
                correctAnswer: "Kyiv"
            },
            {
                question: 10,
                questionText: "What is the capital of Egypt?",
                answers: ["Alexandria", "Cairo", "Giza", "Luxor"],
                correctAnswer: "Cairo"
            },
        ]
    };

    StartQuiz() {
        this.setState({ isQuizStarted: true })
    }

    nextQuestion() {
        this.setState(prev => ({ questionNumber: prev.questionNumber + 1 }))
    }
    prevQuestion() {
        this.setState(prev => ({ questionNumber: prev.questionNumber - 1 }))
    }

    StopQuiz(answers) {
        this.setState({ isQuizStarted: false, questionNumber: 0, answers, answers, showResults: true })
    }

    tryAgain(){
        this.setState(prev => ({showResults: false, answers: []}))
    }

    render() {
        return (
            <>
                <Header />
                <main>
                    {!this.state.showResults ? this.state.isQuizStarted ? (<TestQuestion
                        questionId={this.quiz1.questions[this.state.questionNumber].question}
                        questionText={this.quiz1.questions[this.state.questionNumber].questionText}
                        answers={this.quiz1.questions[this.state.questionNumber].answers}
                        next={this.nextQuestion}
                        prev={this.prevQuestion}
                        stop={this.StopQuiz}
                        questionsCount={this.quiz1.questions.length}
                    />) : (<StartQuiz
                        name={this.quiz1.name}
                        description={this.quiz1.description}
                        StartQuiz={this.StartQuiz}
                    />):
                    <QuizResults quiz={this.quiz1}
                        results={this.state.answers} 
                        tryAgain={this.tryAgain}
                    />}


                </main>
                <Footer />
            </>
        );
    }
}
