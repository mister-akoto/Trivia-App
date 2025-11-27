import React from 'react'
import { useRef, useContext } from 'react'
import { QuizContext } from '../contexts/QuizProvider'
import Button from './Button'

export default function Home() {
  const {setStartQuiz} = useContext(QuizContext)
  const ModalRef = useRef(null)
  ModalRef?.current?.showModal()
  return (
    <dialog ref={ModalRef} className='home-content'>  
             <h1 className="home-header"> 
                The Trivia App
              </h1>
      
              <div className="input-container">
                <h2 className="entername">Test How Smart You think You Are With These Trivia Questions. Enjoy!!</h2>
                <Button className="startQuiz" BeginState="Start" setStartQuiz={setStartQuiz} state={true}/>
              </div> 
    </dialog>
  )
}
