import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import { About } from './Pages/About';

import { Contact } from './Pages/Contact';
import { Country } from './Pages/Country';
import { Home } from './Pages/Home';
import { AppLayout } from './Components/Layout/AppLayout';
import { ErrorPage } from './Pages/ErrorPage';
import { CountryDetails } from './Components/Layout/CountryDetails';
// import { Weather } from './Components/Layout/Weather';

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <Home />
      },
      {
        path: "/about",
        element: <About />
      },
      {
        path: "/country",
        element: <Country />
      },
       {
        path: "country/:id",
        element: <CountryDetails/>
      },
      {
        path: "/contact",
        element: <Contact />
      },
    ]
  }
]);
 const App = () => {
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
      {/* <h1>My React Project</h1> */}
    </div>
  )
}
export default App;