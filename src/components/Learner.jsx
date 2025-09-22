import { useState } from "react";
import { LearnerOBJ } from "./LeanerOBJ";
import Score from "./Score";




export default function Learner(){
    const [learnerData, setLearnerData] = useState(LearnerOBJ.learners);

    return (
    <>
      
          {learnerData.map( (l, i) => (
            <li key={i}>
              <h3>{l.name}{" "}</h3>
              <p>{l.bio}{" "}</p>
            </li>
          ))}
    </>
  )
}









