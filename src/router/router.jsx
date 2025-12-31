import { createBrowserRouter } from "react-router";
import TitleSlide from "../Pages/TitleSlide";
import ProblemSolutionSlide from "../Pages/ProblemSolutionSlide";
import ProjectObjectivesSlide from "../Pages/ProjectObjectivesSlide";
import TechnologiesUsedSlide from "../Pages/TechnologiesUsedSlide";
import SystemArchitecture from "../Pages/SystemArchitecture";
import UserRolesOverview from "../Pages/UserRolesOverview";
import AdminDashboard from "../Pages/AdminDashboard";
import TeacherDashboard from "../Pages/TeacherDashboard";
import StudentDashboard from "../Pages/StudentDashboard";
import AuthenticationSecurity from "../Pages/AuthenticationSecurity";
import UIUX from "../Pages/UIUX";
import KeyFeatures from "../Pages/KeyFeatures";
import SystemAdvantages from "../Pages/SystemAdvantages";
import FutureEnhancements from "../Pages/FutureEnhancements";
import Conclusion from "../Pages/Conclusion";
import ThankYou from "../Pages/ThankYou";
import PresentationLayout from "../Presentation/PresentationLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PresentationLayout />,
    children: [
      { index: true, element: <TitleSlide /> },
      {
        path:"1",
        element:<ProblemSolutionSlide/>
      },
      {
        path:"2",
        element:<ProjectObjectivesSlide/>
      },
      {
        path:"3",
        element:<TechnologiesUsedSlide/>
      },
      {
        path:"4",
        element:<SystemArchitecture/>
      },
      {
        path:"5",
        element:<UserRolesOverview/>
      },
      {
        path:"6",
        element:<AdminDashboard/>
      },
      {
        path:"7",
        element:<TeacherDashboard/>
      },
      {
        path:"8",
        element:<StudentDashboard/>
      },
      {
        path:"9",
        element:<AuthenticationSecurity/>
      },
      {
        path:"10",
        element:<UIUX/>
      },
      {
        path:"11",
        element:<KeyFeatures/>
      },
      {
        path:"12",
        element:<SystemAdvantages/>
      },
      {
        path:"13",
        element:<FutureEnhancements/>
      },
      {
        path:"14",
        element:<Conclusion/>
      },
      {
        path:"15",
        element:<ThankYou/>
      },
     

    ]
    }
]);

export default router;
