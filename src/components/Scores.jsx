import React from 'react'
import { useContext } from 'react'
import { QuizContext } from '../contexts/QuizProvider'
import Button from './Button'
export default function Scores({scores}) {
  const {quizData,setStartQuiz} = useContext(QuizContext)
  const scoreMessages = {
    lowThan50: "You Didn't Score Everything. You Need To Lock in",
    exactly50: "Excelent!!, You scored everything"
  }


  function displayScoreMessage(){
  if(scores <50){
    return scoreMessages.lowThan50
  }else{
    return scoreMessages.exactly50
  }
}







  return (
    <div className='score-container'>
      <h1 className='score-header'> Final Score</h1>
      <h2 className='score'> {scores}/ {quizData.length} </h2>
      <p className="score-message">{displayScoreMessage()}</p>

     <Button  className ="restart-button" setStartQuiz={setStartQuiz} state={false} BeginState={"Restart"}/>
    </div>
  )
}
