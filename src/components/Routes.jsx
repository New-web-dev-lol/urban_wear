
import { Routes, Route } from 'react-router'
import Layout from './Layout'
import About from './About'
import Auth from './Auth'
import Home from './Home'
import NotFound from './NotFound'
import Shop from './Shop'
import Categories from './Categories'
import Cart from './Cart'
import ProductDetail from './ProductDetail'
import AdminDashboard from './AdminDashboard'

function AppRoutes() {
  return (
    <Routes>
      <Route path="/about" element={<Layout><About /></Layout>} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/categories" element={<Layout><Categories /></Layout>} />
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="*" element={<Layout><NotFound /></Layout>} />
      <Route path="/account" element={<Auth />} />
      <Route path="/product/:id" element={<Layout><ProductDetail /></Layout>} />
      <Route path="/cart" element={<Layout><Cart /></Layout>} />
      <Route path="/shop" element={<Layout><Shop /></Layout>} />
    </Routes>
  )
}

export default AppRoutes
