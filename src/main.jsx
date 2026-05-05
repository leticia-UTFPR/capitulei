import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./components/styles/global.css";
import App from './App.jsx'
import { BooksProvider } from './contexts/BooksContext';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BooksProvider>
      <App />
    </BooksProvider>
  </StrictMode>
);