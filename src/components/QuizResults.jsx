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
        <h4>Result {this.state.correctCount} / {this.state.count}</h4>
        <button onClick={this.props.tryAgain}>Try Again</button>
      </div>
    )
  }
}
