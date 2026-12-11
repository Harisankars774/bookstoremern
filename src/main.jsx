import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter> <GoogleOAuthProvider clientId='843704578236-8n3opsgd7l3ers0ufsdjc34r27o14s7u.apps.googleusercontent.com'><App /></GoogleOAuthProvider></BrowserRouter>
  </StrictMode>,
)
