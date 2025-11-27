import React from 'react'

export default function Button({setStartQuiz,state, BeginState,className}) {

  return (
    <button className={className} onClick={()=>setStartQuiz(state)}> {BeginState} Quiz</button>
  )
}
