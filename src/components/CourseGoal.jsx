import "./CourseGoal.css";
import ButtonComponent from "./ButtonComponent";
import { useState } from "react";
import { EXAMPLES } from "../data/coreConcepts";

export default function CourseGoal({
  title = "Software Engineering",
  description,
}) {
  //HOOKS DO REACT : USESTATE
  const [myCourse, setMyCourse] = useState("components");

  function handleClick(message) {
    setMyCourse(message);
  }
  return (
    <div className="p-3 course-goal">
      <h2>Title:{title}</h2>
      <p>Description:{description}</p>
      <menu>
        <ButtonComponent
          isActive={myCourse == "jsx"}
          functionForClick={() => handleClick("jsx")}
        >
          JSX
        </ButtonComponent>
        <ButtonComponent
          isActive={myCourse == "props"}
          functionForClick={() => handleClick("props")}
        >
          Props
        </ButtonComponent>
        <ButtonComponent
          isActive={myCourse == "state"}
          functionForClick={() => handleClick("state")}
        >
          State
        </ButtonComponent>
      </menu>
      <div>
        {!myCourse ? (
          <p>Selecciona uma opção:</p>
        ) : (
          <div>
            <p>{EXAMPLES[myCourse].title}</p>
            <p>{EXAMPLES[myCourse].description}</p>
          </div>
        )}
      </div>
    </div>
  );
}
