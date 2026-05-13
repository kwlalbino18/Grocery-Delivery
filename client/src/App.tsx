import { Routes, Route } from "react-router-dom"
import { Toaster } from "react-hot-toast"
import Login from "./pages/Login"
import Home from "./pages/Home"
import AppLayout from "./pages/AppLayout"
import Products from "./pages/Products"
import ProductPage from "./pages/ProductPage"
import SearchResults from "./pages/SearchResults"
import FlashDeals from "./pages/FlashDeals"
import Checkout from "./pages/Checkout"
import Orders from "./pages/MyOrders"
import OrderTracking from "./pages/OrderTracking"
import Addresses from "./pages/Addresses"
import ProtectedRoute from "./components/ProtectedRoute"

const App = () => {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        duration: 3000,
        style: {
          background: "#1B3022", color: "#fff", borderRadius: "12px", fontSize: "14px"
        }
      }} />

      <Routes>
        {/* Auth pages - No Navbar/Footer */}

        <Route path="/login" element={<Login />} />
        {/*Main pages -with navbar and footer */}

        <Route path="/" element={<AppLayout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
        </Route>

        <Route path="products/:id" element={<ProductPage />} />
        <Route path="search" element={<SearchResults />} />
        <Route path="deals" element={<FlashDeals />} />

        <Route element={<ProtectedRoute />}>

          <Route path="checkout" element={<Checkout />} />
          <Route path="orders" element={<Orders />} />
          <Route path="order/:id" element={<OrderTracking />} />
          <Route path="address" element={<Addresses />} />

        </Route>




      </Routes>
    </>
  )
}

export default App