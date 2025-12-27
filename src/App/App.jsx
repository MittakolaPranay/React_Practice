import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Login, Register, AdminDashboard, AdminProfile, UserDashboard, UserProfile, AdminProtectedRoute, UserProtectedRoute } from '../features'
import Index from './index.jsx'

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Index />
    },
    {
      path: "/login",
      element: <Login />  
    },
    {
      path: "/register",
      element: <Register />  
    },
    {
      path: "/admin",
      element: <AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>,
      children: [
        {
          path: "profile",
          element: <AdminProfile />
        }
      ]
    },
    {
      path: "/user",
      element: <UserProtectedRoute ><UserDashboard /></UserProtectedRoute>,
      children: [
        {
          path: "profile",
          element : <UserProfile />
        }
      ]
    },
  ]);

  return <RouterProvider router={router}/>
}

export default App
                                                   