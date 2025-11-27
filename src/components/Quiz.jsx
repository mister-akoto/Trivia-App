import React, { useState } from 'react'
import "./Quiz.css"
import { QuizContext } from '../contexts/QuizProvider'
import { useContext, useRef } from 'react'
import Options from './Options'
import Scores from './Scores'
import useQuestionData from '../hooks'
import initializeAnswers from '../utilis/initializeAnswers'
import calcScores from '../utilis/calcScores'

export default function Quiz() {
const {quizData,answers} = useContext(QuizContext)
const AllAnswersRef = useRef([])
const scoreRef = useRef(0)
const AllAnswers = AllAnswersRef.current


const {handleNextQuestion, handlePrevQuestion, handleSelectedQuestion, displayOption, displayQuestion, questionNumber,selectedAnswer,showScore}= useQuestionData(quizData, AllAnswers)
initializeAnswers(AllAnswers,quizData)

if (questionNumber>1){
const scores = calcScores(AllAnswers, answers)
scoreRef.current= scores
}





  return (
    
    <div className='quiz-container'>
      <div className="quiz-content">
       { !showScore? <><h1 className="quiz-header"> 
          Question {questionNumber}
        </h1>

        <div className="question-container">
          <h2 className="question">{displayQuestion}</h2>
        </div>
        { displayOption?.map((option)=>{
         return  <Options key={option} option= {option} onClick= {()=>handleSelectedQuestion(option)} />
        })
          }
        
        <p  className='selected-answer'> Selected Answer: {selectedAnswer}</p>
        <div className="btns">
          <button  onClick={handlePrevQuestion} className='btn'> Previous</button>
          <button  onClick={handleNextQuestion} className='btn'> Next</button>
        </div>
        </>: <Scores scores={scoreRef.current}/> }
      </div>
    </div>
  )
}
