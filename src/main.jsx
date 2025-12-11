import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import { UserProvider } from './context/UserContext'
import './features/layout/styles.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/router";

const theme = createTheme({
  palette: {
    primary: { main: '#2A7B79' },
    secondary: { main: '#295C73' },
    background: { default: '#f6f7f9' }
  },
  shape: { borderRadius: 12 }
})

const queryClient = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <UserProvider>
        <QueryClientProvider client={queryClient}>
         
               <RouterProvider router={router} />
            {/* <App /> */}
         
        </QueryClientProvider>
      </UserProvider>
    </ThemeProvider>
  </React.StrictMode>
)
