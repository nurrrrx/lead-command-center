import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider } from './components/theme-provider'
import { TooltipProvider } from './components/ui/tooltip'
import { FilterProvider } from './context/FilterContext'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="lead-command-theme">
      <FilterProvider>
        <TooltipProvider>
          <App />
        </TooltipProvider>
      </FilterProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
