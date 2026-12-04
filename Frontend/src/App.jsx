import { useContext } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { shopContext } from './context/Shopcontext'
import Home from './pages/Home'
import Collections from './pages/Collections'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SearchBar from './components/SearchBar'
import {ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Verify from './pages/Verify'

const App = () => {
  const { token } = useContext(shopContext)

  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>

      <ToastContainer/>
      <Navbar />
      <SearchBar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<Collections />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product/:productId' element={<Product />} />
        <Route path='/cart' element={token ? <Cart /> : <Navigate to='/login' replace />} />
        <Route path='/login' element={<Login />} />
        <Route path='/place-order' element={token ? <PlaceOrder /> : <Navigate to='/login' replace />} />
        <Route path='/orders' element={token ? <Orders /> : <Navigate to='/login' replace />} />
        <Route path='/verify' element={token ? <Verify/>: <Navigate to='/login' replace />} />
      </Routes>

      <Footer />

    </div>
  )
}

export default App