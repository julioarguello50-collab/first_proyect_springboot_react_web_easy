import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {App} from './App.jsx'
import { ProductComponent } from './components/ProductComponent.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductComponent title = {'Products en react'}/>
  </StrictMode>,
)
