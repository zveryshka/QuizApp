import React, { Component } from 'react'
import style from "../styles/components/QuizResults.module.scss"

export default class QuizResults extends Component {
    constructor(props) {
        super(props)
        this.state = {
            count: props.quiz.questions.length,
            correctCount: props.quiz.questions
            .filter((question, i)=> question.correctAnswer === props.results[i]).length
        }
    }

  render() {
    return (
      <div className={style.wrapper}>
        <h2>{this.props.quiz.name}</h2>
        <h4>Result {this.state.correctCount} / {this.state.count}</h4>
        <div>
          {this.props.quiz.questions.map((q, index)=>(
            <div key={q.questionID}>
              <h4>{q.questionText}</h4>
              <ul>
                {q.answers.map((a, i)=>(
                  <li key={i} className={
                    q.correctAnswer === a && this.props.results[index] === a ? style.correct : this.props.results[index] === a && q.correctAnswer !== a ? style.wrong : ""
                  }>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <button onClick={this.props.tryAgain}>Try Again</button>
      </div>
    )
  }
}
