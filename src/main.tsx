import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import './styles.css'
import { App } from './App'
import { EditorialConcept } from './components/EditorialConcept'

createRoot(document.getElementById('root')!).render(<StrictMode>{new URLSearchParams(location.search).get('concept') === 'editorial' ? <EditorialConcept /> : <App />}</StrictMode>)
