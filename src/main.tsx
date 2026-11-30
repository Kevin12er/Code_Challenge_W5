import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import { CatalogPage } from './pages/CatalogPage'
import { catalogLoader } from './loaders/catalogLoader'


const router = createBrowserRouter([{
  path: '/',
  element: <CatalogPage />, 
  loader: catalogLoader //loader disini aku serahkan ke router, tidak menggunakan catalogrouter(), supaya routerlah yang memutuskan jika url path nya cocok lalu dijalankan
}])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
