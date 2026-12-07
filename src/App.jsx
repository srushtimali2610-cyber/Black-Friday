import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'
import Shop from './components/Shop'
import Detail from './components/Detail'
import About from './components/About'
import Contact from './components/Contact'
import { AppProvider } from './context/AppContext'
import Cart from './pages/Cart'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <AppProvider>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/shop' element={<Shop />} />
            <Route path='/details/:id' element={<Detail />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/cart' element={<Cart/>}/>
          </Routes>
          <Footer />
        </AppProvider>
      </BrowserRouter>
    </>
  )
}

export default App
