import React from 'react'

export default function Options({option, onClick}) {

  
  return (
 <div className="options-container" onClick={onClick}>
  <p className='options'> {option} </p>
  </div>
  )
}
