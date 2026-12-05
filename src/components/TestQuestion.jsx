import React, { Component } from "react";
import style from "../styles/components/TestQuestion.module.scss"

export default class TestQuestion extends Component {
    constructor(props) {
        super(props);
        this.state = {
            userAnswers: [],
            timer: 300
        }
        this.addAnswer = this.addAnswer.bind(this);
    }

    addAnswer = (event) =>{
        let answer = event.target.value;
        this.setState(prev => {
            prev.userAnswers[this.props.questionId - 1] = answer
            return prev
        })
        console.log(this.state)
    }

    componentDidUpdate(prevProps){
        if(prevProps.questionId !== this.props.questionId){
            document.querySelectorAll(".radio").forEach((input) => {
                input.checked = this.state.userAnswers[this.props.questionId - 1] === input.value
            })
        }
    }

    componentDidMount(){
        console.log("компонента з'явилась")
        this.interval = setInterval(()=>{
            this.setState(prev=>{
                prev.timer--
                return prev
            })
        }, 1000)
        
    }

    componentWillUnmount(){
        clearInterval(this.interval)
        console.log("компонента знищилась")
    }

    render() {
        return (
            <div className={style.question}>
                <h2>
                    Question {this.props.questionId}: {this.props.questionText}
                </h2>
                <progress value={this.state.userAnswers.filter(el=>el).length} max={this.props.questionsCount} style={{width: "100%"}}></progress>
                <h2>Time: {this.state.timer} seconds</h2>
                <ul>
                    {this.props.answers.map((question, i) => (
                        <li key={i} className="form-field">
                            <input
                                type="radio"
                                name="answer"
                                id={"answer_" + i} 
                                value={question}
                                className="radio theme-success"
                                onChange={this.addAnswer}
                            />
                            <label htmlFor={"answer_" + i} >{question}</label>
                        </li>
                    ))}
                </ul>
                <div className={style.btns}>
                <button  className='btn' onClick={this.props.prev} disabled={this.props.questionId === 1}>Prev</button>
                
                <button  className='btn' onClick={this.props.next} disabled={this.props.questionId === this.props.questionsCount}>Next</button>
                </div>
                <button className='btn' onClick={() => this.props.stop(this.state.userAnswers)} >stop</button>
            </div>
        );
    }
}


