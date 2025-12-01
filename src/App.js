import './App.css';
import Header from './components/Header';
import Body from './components/Body';
import store from "./utils/store"
import { Provider } from 'react-redux';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import VideoContainer from './components/VideoContainer';
import Watchcard from './components/Watchcard';

const approuter = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <VideoContainer />
      },
      {
        path: "watch",
        element: <Watchcard />
      }
    ]
  }
]);

function App() {
  return (
    <Provider store={store}>
      <Header />
      <RouterProvider router={approuter} />
    </Provider>
  );
}

export default App;
