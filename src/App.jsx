import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import FirstComponent from "./components/FirstComponent.jsx";
import MainGoal from "./components/MainGoal.jsx";
import Card from "./components/Card.jsx";
import { goals, userData, description } from "./data/ourData.js";
import CourseGoal from "./components/CourseGoal.jsx";
import Login from "./components/Login.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import Discount from "./components/DIscountComponent.jsx";
import Delete from "./components/Delete.jsx";
import CardBox from "./components/cards/CardBox.jsx";
import ShoppingItem from "./components/ShoppingItem.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage.jsx";
import ContentPage from "./pages/ContentPage";
import FrontOffice from "./components/layouts/FrontOffice.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import CoursesList from "./pages/CoursesList.jsx";
import CourseDetail from "./pages/CourseDetail.jsx";
import Prendas from "./pages/Prendas.jsx";
import DetalhesPrendas from "./pages/DetalhesPrendas.jsx";

const routes = createBrowserRouter([
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <FrontOffice />,
    children: [
      { path: "/", element: <Homepage /> },
      { path: "/content", element: <ContentPage /> },
      { path: "/courses", element: <CoursesList /> },
      { path: "/course-detail/:name", element: <CourseDetail /> },
      { path: "/prendas", element: <Prendas /> },
      { path: "/prendas/:id", element: <DetalhesPrendas /> },
    ],
  },
]);

function App() {
  const [count, setCount] = useState(0);

  return <RouterProvider router={routes} />;
  // return (
  //   <>
  //     <CourseGoal
  //       title="Web Development"
  //       description="Learn the fundamentals of web development with HTML, CSS, and JavaScript."
  //     />
  //     <CardBox />
  //     <ShoppingItem />

  //     <FirstComponent />
  //     <MainGoal goal={goals[0]} />
  //     <MainGoal goal={goals[1]} />
  //     <MainGoal goal={goals[2]} />

  //     <Discount />

  //     <Delete />

  //     <section id="center">
  //       <div className="hero">
  //         <img src={heroImg} className="base" width="170" height="179" alt="" />
  //         <img src={reactLogo} className="framework" alt="React logo" />
  //         <img src={viteLogo} className="vite" alt="Vite logo" />
  //       </div>
  //       <div>
  //         <h1>Get started in 3 ... 2 ... 1</h1>

  //         <p>
  //           Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
  //         </p>
  //       </div>
  //       <button
  //         type="button"
  //         className="counter"
  //         onClick={() => setCount((count) => count + 1)}
  //       >
  //         Count is {count}
  //       </button>
  //     </section>

  //     <div className="ticks"></div>

  //     <section id="next-steps">
  //       <Card {...userData} />
  //       <Card firstName="Bruno" title="Coordenador" />
  //       <Card firstName="António" title="Formador" />
  //     </section>

  //     <div className="ticks"></div>
  //     <section id="spacer"></section>
  //     <Login />
  //   </>
  // );
}

export default App;
