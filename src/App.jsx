import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import HomeWrappers from './wrappers/HomeWrappers'
import Home from './pages/Home'
import Register from './pages/Register'
import Login from './pages/Login'
import ErrorPage from './pages/ErrorPage'
import Dashboard from './pages/Dashboard'
import Stats from './pages/Stats'
import Movies from './pages/Movies'
import Movie from './components/Movie'
import CreateMovieReview from './pages/CreateMovieReview'
import EditReview from './pages/EditReview'
import { ToastContainer } from 'react-toastify'


const App = () => {
 const router = createBrowserRouter([
  {
    path:'/',
    element:<HomeWrappers />,
    children: [
      {
      path: "",
      element: <Home />
      },
      {
        path: "/register",
        element: <Register />
      },
      {
        path: "/login",
        element: <Login /> 
      }
    ],
    errorElement: <ErrorPage />
  },
  {
    path: '/dashboard',
    element: <Dashboard/>,
    children: [
      {
        index: true,
        element: <Stats />
      },
      {
        path:"movies",
        element: <Movies />,
        children: [
          {
            path:'movie',
            element: <Movie/>,
          }
        ]
      },
      {
        path:"createMovieReview",
        element: <CreateMovieReview />
      },
      {
        path:"editReview",
        element: <EditReview />
      }
    ]
  }
 ])
 return (
  <>
  <ToastContainer
   />
  <RouterProvider router = {router} />
  </>
 )
}

export default App