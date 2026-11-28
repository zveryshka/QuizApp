import React, { Component } from 'react'
import style from "../styles/components/StartQuiz.module.scss"

export default class StartQuiz extends Component {
  render() {
    return (
      <div className={style.wrapper}>
        <h1>{this.props.name}</h1>
        <p>{this.props.description}</p>
        <button className='btn' onClick={this.props.StartQuiz}>Start</button>
      </div>
    )
  }
}
