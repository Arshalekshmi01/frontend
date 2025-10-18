import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Drlist from "./components/Drlist";
import Drdetail from "./components/Drdetail";
import Appointment from "./components/Appointment";
import Myappointments from "./components/Myappointments";
import Updatepassword from "./components/Updatepassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,  
    children: [
      { path: "/", element: <Home /> },
      { path: "signup", element: <Signup /> },
      { path: "login", element: <Login /> },
      { path: "drlist", element: <Drlist /> },
      { path: "drdetail/:id", element: <Drdetail /> },
      { path: "appointment/:docid", element: <Appointment /> },
      { path: "myappointments/:id", element: <Myappointments /> },
      { path: "updatepassword", element: <Updatepassword /> },
    ],
  },
]);

export default router;
