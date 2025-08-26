import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Product from './Components/Product.jsx';
import Contact from './Components/Contact.jsx';
import Login from './Components/Login.jsx';
import SignUp from './Components/SignUp.jsx';
import Terms from './Components/Terms&Condition.jsx';
import ProfileContext from './Context/ProfileContext.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
      {
        path: '/product',
        element: <Product></Product>
      },
      {
        path: '/contact',
        element: <Contact></Contact>
      },
      {
        path: '/login',
        element: <Login></Login>
      },
      {
        path: '/signup',
        element: <SignUp></SignUp>
      },
      {
        path: '/terms',
        element: <Terms></Terms>
      },
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProfileContext>
      <RouterProvider router={router} />
    </ProfileContext>
  </StrictMode>,
)
