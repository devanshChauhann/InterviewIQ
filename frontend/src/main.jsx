import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import AuthProvider from './context/AuthContext.jsx'
import InterviewProvider from './context/InterviewContext.jsx'
import ThemeProvider from './context/ThemeContext.jsx'
import ToastProvider from './components/common/Toast.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <AuthProvider>
        <InterviewProvider>
          <ToastProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ToastProvider>
        </InterviewProvider>
      </AuthProvider>
    </ThemeProvider>
  </StrictMode>,
)
