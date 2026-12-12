import React, { Component } from 'react'
import style from "../styles/components/StartPage.module.scss"

export default class StartPage extends Component {
  render() {
    return (
      <div className={style.wrapper}>
        <h1>Choose Quiz</h1>
        <div className={style.grid}>
            {this.props.quizzes.map((quiz, i)=>(
                <div key={i} onClick={()=>this.props.setQuiz(i)} className={style.item}>
                    <h3>{quiz.name}</h3>
                    <p>{quiz.description}</p>
                </div>
            ))}
        </div>
      </div>
    )
  }
}
