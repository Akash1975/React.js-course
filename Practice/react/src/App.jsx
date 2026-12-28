import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import './App.css'
import { Provider } from './components/context/Context'
import { ThemeProvide, Toggle } from './components/context/DarkLight'
import Home from './components/context/Home'
import { Reducer } from './components/Hooks/useReducer/Reducer'
import { Todo } from './components/projects/Todo/Todo'
import Handletoggle from './components/projects/Toggle/Toggle'
import AppLayout from './components/layout/AppLayout'


export const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: < AppLayout />,
      children: [
        {
          path: '/',
          element: <Home />
        },
        {
          path: '/theme',
          element: <ThemeProvide />
        },
        {
          path: '/todo',
          element: <Todo />
        },
        {
          path: '/toggle',
          element: <Handletoggle />
        }
      ]
    }
  ]);

  // const router = createBrowserRouter(
  //   createRoutesFromElements(
  //     <Route >
  //       <Route path='/' element={<Home />} />
  //       <Route path='/toggle' element={<Handletoggle />} />
  //     </Route>
  //   )
  // )
  return (
    <RouterProvider router={router} />
  );
}

export default App
