import './App.css'
import Statistics from './components/Statistics/Statistics'
import FeedbackOptions from './components/FeedbackOptions/FeedbackOptions'
import Section from './components/Section/Section'
import { Component } from 'react'


class App extends Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0
  }

  countTotalFeedBack = () => {
    const {good, neutral, bad} = this.state
    return (
      good + neutral + bad
    )
  }


  handleCount = (type) => {
    this.setState((prev)=>({
      [type]:prev[type] + 1
    }))

  }

  countPositiveFeedBackPercentage = () => {
  const {good} = this.state
  return (
    Math.floor((good / this.countTotalFeedBack()) * 100)
  )
}


  render() {
    const {good, neutral, bad} = this.state

    const option = Object.keys(this.state) 


    return (
      <>
      <Section title="please leave feedback">
     
 <FeedbackOptions options={option} onLeaveFeedback={this.handleCount}/>
      </Section>

     
        {/* <div>
          <h1>Please leave feedback</h1>
          <button onClick={() =>this.handleCount("good")} type="button">Good</button>
          <button onClick={() =>this.handleCount("neutral")} type="button">Neutral</button>
          <button onClick={() =>this.handleCount("bad")} type="button">Bad</button>
        </div> */}

        <Section title="Statistics">
          {this.countPositiveFeedBackPercentage() > 0? <Statistics good={good} neutral={neutral} bad={bad} total={this.countTotalFeedBack()} positivePercentage={this.countPositiveFeedBackPercentage()}/> : "There is no feedback"}
        
        </Section>
       
        {/* <div>
          <h2>Statistics</h2>
          <p>Good: {good}</p>
          <p>Neutral: {neutral}</p>
          <p>Bad: {bad}</p>
          <p>Total: {this.countTotalFeedBack()}</p>
          <p>Positive feedback: {this.countPositiveFeedbackPercentage()}%</p>
        </div> */}
      </>
    )
  }
}

export default App