import { useState } from "react"



export default function useQuestionData(quizData, AllAnswers){

  const [questionNumber, setQuestionNumber]= useState(1)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [showScore, setShowScore]= useState(false)
  const quizQuestions = quizData[questionNumber-1]
  const displayQuestion = quizQuestions?.question
  const displayOption = quizQuestions?.options

  function handleNextQuestion(){
  setQuestionNumber(prev =>{
    const newCount = prev + 1
    setSelectedAnswer(()=>{
      if(AllAnswers[newCount-1] !== null){
        return AllAnswers[newCount-1]
      }else{
        return null
      }
    })
    if (newCount === quizData?.length-1){
      setShowScore(true)
    }
    return newCount
  })
}


function handlePrevQuestion(){
  setQuestionNumber(prev =>{
    const newCount = Math.max(1,prev - 1)
    setSelectedAnswer(AllAnswers[newCount-1])
    return newCount
  })
}

function handleSelectedQuestion(option){
  setSelectedAnswer(prev =>{
    const newOption = option
    return  newOption
  })

  AllAnswers[questionNumber-1] = option
}


return {handleNextQuestion, handlePrevQuestion, handleSelectedQuestion, displayOption, displayQuestion, questionNumber,selectedAnswer,showScore}
}