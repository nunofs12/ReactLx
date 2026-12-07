import { Link } from "react-router-dom";

export default function CoursesList() {
  return (
    <>
      <h1>Lista de cursos</h1>
      <ul>
        <li>
          Software Developer <Link to="/course-detail/sd">aqui</Link>
        </li>
        <li>
          Data Analyst <Link to="/course-detail/da">aqui</Link>
        </li>
      </ul>
    </>
  );
}
