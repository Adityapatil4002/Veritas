import { createBrowserRouter } from "react-router-dom";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/home";
import Interview from "./features/interview/pages/interview";
import History from "./features/interview/pages/history"; // <-- 1. Import the History page
import Login from "./features/auth/Pages/login";
import Register from "./features/auth/Pages/register";
import Profile from "./features/interview/pages/profile";


export const router = createBrowserRouter([
  {
    path: "/login/*",
    element: <Login />,
  },
  {
    path: "/register/*",
    element: <Register />,
  },
  {
    path: "/",
    element: (
      <Protected>
        <Home />
      </Protected>
    ),
  },
  // <-- 2. Add the missing History route here
  {
    path: "/history",
    element: (
      <Protected>
        <History />
      </Protected>
    ),
  },
  {
    path: "/interview/:interviewId",
    element: (
      <Protected>
        <Interview />
      </Protected>
    ),
  },
  {
    path: "/profile",
    element: (
      <Protected>
        <Profile />
      </Protected>
    ),
  },
]);
