import React, { createContext, useState, useEffect } from 'react'

export const QuizContext = createContext()

export default function QuizProvider({children}) {
  const [quizData, setQuizData] = useState([])
  const [startQuiz, setStartQuiz] = useState(false)

  
    async function fetchQuizData(){
      const resp = await fetch('https://eaxeli.com/api/v1/questions/quiz')
      const quizData = await resp.json()
      const questions =  quizData?.questions
      setQuizData(questions)
    }
   const answers = quizData.map(question=> question.answer)

 

    
  useEffect(()=>{
    fetchQuizData()
  },[])

 



    
  return (
   <QuizContext.Provider value={{quizData, answers,startQuiz, setStartQuiz}} >
    {children}
   </QuizContext.Provider>
  )
}
