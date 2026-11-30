import { Routes, Route } from 'react-router-dom'
import NavBar from './components/organisms/NavBar'
import Home from './pages/Home'
import Products from './pages/Products'
import Contact from './pages/Contact'
import ProductDetail from './pages/ProductDetail'
import Admin from './pages/Admin'
import Register from './pages/Register'
import Checkout from './pages/Checkout'
import CartDrawer from './components/organisms/CartDrawer'
import Login from './pages/Login'
import Ventas from './pages/Ventas'
import NotFound from './pages/NotFound'
import ProtectedRoute from './routes/ProtectedRoute'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route
          path="/admin"
          element={(
            <ProtectedRoute adminOnly>
              <Admin />
            </ProtectedRoute>
          )}
        />
        <Route
          path="/ventas"
          element={(
            <ProtectedRoute allowedRoles={['ADMIN', 'VENDEDOR']}>
              <Ventas />
            </ProtectedRoute>
          )}
        />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/checkout"
          element={(
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          )}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CartDrawer />
    </>
  )
}

export default App
