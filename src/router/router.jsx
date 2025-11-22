import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../pages/Home/Home";
import AuthLayout from "../Layouts/AuthLayout";
import Login from "../pages/Authentication/Login/Login";
import Register from "../pages/Authentication/Login/register/Register";
import Coverage from "../pages/Coverage/Coverage";
import PrivateRout from "../routs/PrivateRout";
import SendParcel from "../pages/Home/sendParcel/SendParcel";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children:[
        {index: true,
            Component: Home
        },
        {
          path:"/coverage",
          Component: Coverage,
          loader: () => fetch('/serviceCenter.json')
        },
        {
          path: 'sendParcel',
          element: <PrivateRout><SendParcel></SendParcel></PrivateRout>
        }
    ]
  },

  {
    path:"/",
    Component:AuthLayout,
    children:[
      {
        path:"login",
        Component:Login
      },
      {
        path: 'register',
        Component: Register
      }
    ]
  }
]);