export default function calcScores(AllAnswers, answers){
  let oldScore = 0
  const correctAnswers = answers?.map((answer,index)=>{
    if(AllAnswers[index] === answer){
      oldScore +=1
    }
  })
  return oldScore 
}