import React, { Component } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TestQuestion from "./components/TestQuestion";
import StartQuiz from "./components/StartQuiz";
import QuizResults from "./components/QuizResults";
import StartPage from "./components/StartPage";

export default class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            isQuizStarted: false,
            questionNumber: 0,
            answers: [],
            showResults: false,
            chooseQuiz: null,

        }
        this.StartQuiz = this.StartQuiz.bind(this)
        this.nextQuestion = this.nextQuestion.bind(this)
        this.prevQuestion = this.prevQuestion.bind(this)
        this.StopQuiz = this.StopQuiz.bind(this)
        this.tryAgain = this.tryAgain.bind(this)
        this.setQuiz = this.setQuiz.bind(this)
    }

    quizzes = [
        {
            name: "Capitals",
            description: "Guess the capital of the country",
            questions: [
                { question: 1, questionText: "What is the capital of Spain?", answers: ["Barcelona", "Madrid", "Salvador", "Rome"], correctAnswer: "Madrid" },
                { question: 2, questionText: "What is the capital of France?", answers: ["Lyon", "Paris", "Marseille", "Nice"], correctAnswer: "Paris" },
                { question: 3, questionText: "What is the capital of Germany?", answers: ["Munich", "Hamburg", "Berlin", "Frankfurt"], correctAnswer: "Berlin" },
                { question: 4, questionText: "What is the capital of Italy?", answers: ["Venice", "Milan", "Naples", "Rome"], correctAnswer: "Rome" },
                { question: 5, questionText: "What is the capital of Japan?", answers: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"], correctAnswer: "Tokyo" },
                { question: 6, questionText: "What is the capital of Canada?", answers: ["Toronto", "Vancouver", "Ottawa", "Montreal"], correctAnswer: "Ottawa" },
                { question: 7, questionText: "What is the capital of Australia?", answers: ["Sydney", "Melbourne", "Canberra", "Perth"], correctAnswer: "Canberra" },
                { question: 8, questionText: "What is the capital of Brazil?", answers: ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], correctAnswer: "Brasília" },
                { question: 9, questionText: "What is the capital of Ukraine?", answers: ["Lviv", "Odesa", "Kharkiv", "Kyiv"], correctAnswer: "Kyiv" },
                { question: 10, questionText: "What is the capital of Egypt?", answers: ["Alexandria", "Cairo", "Giza", "Luxor"], correctAnswer: "Cairo" }
            ]
        },
        {
            name: "Science",
            description: "Test your knowledge of science",
            questions: [
                { question: 1, questionText: "What planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Mercury"], correctAnswer: "Mars" },
                { question: 2, questionText: "What is the chemical symbol for water?", answers: ["CO2", "O2", "H2O", "NaCl"], correctAnswer: "H2O" },
                { question: 3, questionText: "How many bones are in the adult human body?", answers: ["196", "206", "216", "226"], correctAnswer: "206" },
                { question: 4, questionText: "What gas do plants absorb?", answers: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correctAnswer: "Carbon dioxide" },
                { question: 5, questionText: "What is the center of an atom called?", answers: ["Electron", "Proton", "Nucleus", "Neutron"], correctAnswer: "Nucleus" },
                { question: 6, questionText: "What is the closest star to Earth?", answers: ["Sirius", "Sun", "Polaris", "Vega"], correctAnswer: "Sun" },
                { question: 7, questionText: "What force keeps us on the ground?", answers: ["Magnetism", "Friction", "Gravity", "Pressure"], correctAnswer: "Gravity" },
                { question: 8, questionText: "What is the largest organ in the human body?", answers: ["Heart", "Liver", "Skin", "Lungs"], correctAnswer: "Skin" },
                { question: 9, questionText: "At what temperature does water boil at sea level?", answers: ["50°C", "75°C", "100°C", "120°C"], correctAnswer: "100°C" },
                { question: 10, questionText: "Which planet has the most prominent rings?", answers: ["Mars", "Saturn", "Earth", "Neptune"], correctAnswer: "Saturn" }
            ]
        },
        {
            name: "History",
            description: "Explore important events from world history",
            questions: [
                { question: 1, questionText: "In which year did World War II end?", answers: ["1943", "1944", "1945", "1946"], correctAnswer: "1945" },
                { question: 2, questionText: "Who was the first President of the United States?", answers: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], correctAnswer: "George Washington" },
                { question: 3, questionText: "Which ancient civilization built the pyramids of Giza?", answers: ["Romans", "Greeks", "Egyptians", "Persians"], correctAnswer: "Egyptians" },
                { question: 4, questionText: "Who discovered penicillin?", answers: ["Isaac Newton", "Alexander Fleming", "Albert Einstein", "Louis Pasteur"], correctAnswer: "Alexander Fleming" },
                { question: 5, questionText: "In which country did the Renaissance begin?", answers: ["France", "England", "Italy", "Germany"], correctAnswer: "Italy" },
                { question: 6, questionText: "Who was the first person to walk on the Moon?", answers: ["Buzz Aldrin", "Yuri Gagarin", "Neil Armstrong", "John Glenn"], correctAnswer: "Neil Armstrong" },
                { question: 7, questionText: "Which empire was ruled by Julius Caesar?", answers: ["Greek Empire", "Roman Empire", "Ottoman Empire", "Persian Empire"], correctAnswer: "Roman Empire" },
                { question: 8, questionText: "In which year did the Berlin Wall fall?", answers: ["1987", "1988", "1989", "1991"], correctAnswer: "1989" },
                { question: 9, questionText: "Who was known as the Maid of Orleans?", answers: ["Cleopatra", "Joan of Arc", "Queen Victoria", "Marie Curie"], correctAnswer: "Joan of Arc" },
                { question: 10, questionText: "Which ship sank in 1912?", answers: ["Britannic", "Lusitania", "Titanic", "Queen Mary"], correctAnswer: "Titanic" }
            ]
        },
        {
            name: "Technology",
            description: "Test your knowledge of computers and technology",
            questions: [
                { question: 1, questionText: "What does CPU stand for?", answers: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], correctAnswer: "Central Processing Unit" },
                { question: 2, questionText: "Which company created the Windows operating system?", answers: ["Apple", "Google", "Microsoft", "IBM"], correctAnswer: "Microsoft" },
                { question: 3, questionText: "What does HTML stand for?", answers: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Main Language", "Home Tool Markup Language"], correctAnswer: "HyperText Markup Language" },
                { question: 4, questionText: "Which language is primarily used for styling web pages?", answers: ["Python", "CSS", "Java", "C++"], correctAnswer: "CSS" },
                { question: 5, questionText: "What does URL stand for?", answers: ["Uniform Resource Locator", "Universal Reference Link", "Unified Resource Language", "User Routing Location"], correctAnswer: "Uniform Resource Locator" },
                { question: 6, questionText: "Which company developed the Android operating system?", answers: ["Microsoft", "Apple", "Google", "Samsung"], correctAnswer: "Google" },
                { question: 7, questionText: "What is the binary number system based on?", answers: ["2 digits", "8 digits", "10 digits", "16 digits"], correctAnswer: "2 digits" },
                { question: 8, questionText: "Which device is used to connect to a computer network?", answers: ["Scanner", "Router", "Printer", "Monitor"], correctAnswer: "Router" },
                { question: 9, questionText: "What does AI stand for?", answers: ["Automated Internet", "Artificial Intelligence", "Advanced Interface", "Applied Information"], correctAnswer: "Artificial Intelligence" },
                { question: 10, questionText: "Which language is commonly used for web development?", answers: ["JavaScript", "SQL", "Bash", "Assembly"], correctAnswer: "JavaScript" }
            ]
        },
        {
            name: "Movies",
            description: "How well do you know famous movies?",
            questions: [
                { question: 1, questionText: "Who directed the movie Titanic (1997)?", answers: ["Steven Spielberg", "James Cameron", "Christopher Nolan", "Ridley Scott"], correctAnswer: "James Cameron" },
                { question: 2, questionText: "What is the name of the wizarding school in Harry Potter?", answers: ["Narnia", "Hogwarts", "Camelot", "Neverland"], correctAnswer: "Hogwarts" },
                { question: 3, questionText: "Which movie features the character Jack Sparrow?", answers: ["The Mummy", "Pirates of the Caribbean", "Peter Pan", "Treasure Island"], correctAnswer: "Pirates of the Caribbean" },
                { question: 4, questionText: "What is the name of the kingdom in Frozen?", answers: ["Arendelle", "Atlantis", "Genovia", "Corona"], correctAnswer: "Arendelle" },
                { question: 5, questionText: "Which actor played Iron Man in the Marvel movies?", answers: ["Chris Evans", "Chris Hemsworth", "Robert Downey Jr.", "Mark Ruffalo"], correctAnswer: "Robert Downey Jr." },
                { question: 6, questionText: "What is the name of Simba's father in The Lion King?", answers: ["Scar", "Mufasa", "Rafiki", "Timon"], correctAnswer: "Mufasa" },
                { question: 7, questionText: "Which movie features the quote 'May the Force be with you'?", answers: ["Star Trek", "Star Wars", "Avatar", "The Matrix"], correctAnswer: "Star Wars" },
                { question: 8, questionText: "What type of creature is Shrek?", answers: ["Troll", "Ogre", "Goblin", "Giant"], correctAnswer: "Ogre" },
                { question: 9, questionText: "Which movie features a character named Neo?", answers: ["Inception", "The Matrix", "Interstellar", "Blade Runner"], correctAnswer: "The Matrix" },
                { question: 10, questionText: "What is the name of the cowboy in Toy Story?", answers: ["Buzz", "Woody", "Rex", "Andy"], correctAnswer: "Woody" }
            ]
        }
    ];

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

    tryAgain() {
        this.setState(prev => ({ showResults: false, answers: [], chooseQuiz: null }))
    }

    setQuiz(index) {
        this.setState({ chooseQuiz: index })
    }

    render() {
        return (
            <>
                <Header />
                <main>
                    {this.state.chooseQuiz == null && <StartPage quizzes={this.quizzes} setQuiz={this.setQuiz} />}
                    {this.state.chooseQuiz !== null && (!this.state.showResults ? this.state.isQuizStarted ? (<TestQuestion
                        questionId={this.quizzes[this.state.chooseQuiz].questions[this.state.questionNumber].question}
                        questionText={this.quizzes[this.state.chooseQuiz].questions[this.state.questionNumber].questionText}
                        answers={this.quizzes[this.state.chooseQuiz].questions[this.state.questionNumber].answers}
                        next={this.nextQuestion}
                        prev={this.prevQuestion}
                        stop={this.StopQuiz}
                        questionsCount={this.quizzes[this.state.chooseQuiz].questions.length}
                    />) : (<StartQuiz
                        name={this.quizzes[this.state.chooseQuiz].name}
                        description={this.quizzes[this.state.chooseQuiz].description}
                        StartQuiz={this.StartQuiz}
                    />) :
                        <QuizResults quiz={this.quizzes[this.state.chooseQuiz]}
                            results={this.state.answers}
                            tryAgain={this.tryAgain}
                        />)}


                </main>
                <Footer />
            </>
        );
    }
}
