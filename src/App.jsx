import { useContext, useEffect, useRef } from "react";
import Quiz from "./components/Quiz";
import { QuizContext } from "./contexts/QuizProvider";
import Home from "./components/Home";

function App() {
  const { startQuiz} = useContext(QuizContext);
  return <> {startQuiz? <Quiz/> : <Home/>}
   
  </>;
}

export default App;
