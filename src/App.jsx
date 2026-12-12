
import { BrowserRouter } from 'react-router'
import AppRoutes from './components/Routes'
import CartProvider from './context/CartContext'

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </CartProvider>
  )
}

export default App
