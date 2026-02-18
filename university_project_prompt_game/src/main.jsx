import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import './styles/App.css'

import './styles/icomoon/style.css'
import './styles/fonts/font.css'
import 'react-toastify/dist/ReactToastify.css';


import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import {AuthProvider} from "./components/AuthContext.jsx";


createRoot(document.getElementById('root')).render(

      <BrowserRouter>
      <AuthProvider>
          <App />
      </AuthProvider>
      </BrowserRouter>
  ,
)
