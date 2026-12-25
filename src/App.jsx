import { Route, Routes, Link } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Category from './pages/Category'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category" element={<Category />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />

        <Route
          path="*"
          element={
            <main className="container-page py-20 text-center">
              <h1 className="text-3xl font-bold">Page not found</h1>

              <Link
                to="/"
                className="mt-4 inline-block underline"
              >
                Go home
              </Link>
            </main>
          }
        />
      </Routes>

      <Footer />
    </div>
  )
}