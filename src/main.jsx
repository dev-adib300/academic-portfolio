import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom'
import Main from './Layout/Main'
import Home from './Pages/Home/Home/Home'
import Publications from './Pages/Publications/Publications'
import AcademicActivitiesPage from './Pages/AcademicActivitiesPage/AcademicActivitiesPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Main></Main>,
    children: [
      {
        path: '/',
        element: <Home></Home>
      },
      {
        path: '/publications',
        element: <Publications></Publications>
      },
      {
        path: '/academic-activities',
        element: <AcademicActivitiesPage></AcademicActivitiesPage>
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
