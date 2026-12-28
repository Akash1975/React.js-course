
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';

import { AppLayout } from './components/Layout/AppLayout';
import Home from './components/projects/navbar/pages/Home';
import About from './components/projects/navbar/pages/About';
import Movies from './components/projects/navbar/pages/Movies';
import Contact from './components/projects/navbar/pages/Contact';
import { ErrorPage } from './components/projects/navbar/pages/ErrorPage';
import { GetMoviesData } from './components/projects/navbar/api/GetAPIData';
import { PageLoader } from './components/Layout/Loading';
import { MoviesDetails } from './components/projects/navbar/UI/MoviesDetails';
import { GetMoviesDetails } from './components/projects/navbar/api/GetMoviesDetails';

// Temporary loader for testing
<PageLoader />

function App() {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Home />,
          loader: PageLoader
        },
        {
          path: 'about',
          element: <About />,
          // loader: PageLoader
        },
        {
          path: 'movies',
          element: <Movies />,
          loader: GetMoviesData
        },
        {
          path: 'movie/:movieID',
          element: <MoviesDetails />,
          loader: GetMoviesDetails

        },
        {
          path: 'contact',
          element: <Contact />,
          // loader: PageLoader
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

export default App;
