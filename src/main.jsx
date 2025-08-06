import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { LoginProvider } from './contexts/loginContext.jsx'

createRoot(document.getElementById('root')).render(
 
<LoginProvider>
<App />

  </LoginProvider> 
)
