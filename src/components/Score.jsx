import { LearnerOBJ } from "./LeanerOBJ";
import { useState } from "react";


export default function Score(){
    const [scoreData, setScoreData] = useState(LearnerOBJ.learners.scores);

    return (
        <>
            {scoreData.map( (s, i) => (
            <li key={i}>
              <p>Date: {s.date}</p>
              <p>Score: {s.score}</p>
            </li>
          ))}
        </>
    )

}