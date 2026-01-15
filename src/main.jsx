import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import RootLayout from './RootLayout.jsx';
import About from './Pages/About.jsx';
import Product from './Pages/Product.jsx';
import { Provider } from 'react-redux'
import store from "./store/store.js"
import { ToastContainer } from 'react-toastify';
import firebaseConfig from "../firebaseConfig.js"

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: App },
      { path: "about", Component: About },
      { path: "product", Component: Product },
    ],
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <ToastContainer />
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)                                             
