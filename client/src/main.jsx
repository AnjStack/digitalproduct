import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppState from './context/AppState.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'



createRoot(document.getElementById('root')).render(
  <AppState>
      <ErrorBoundary>
         <App />
      </ErrorBoundary>
   
  </AppState>,
)
