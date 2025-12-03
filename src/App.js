import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Container } from 'react-bootstrap'
import Header from './components/Header'
import Footer from './components/Footer'
import HomeScreen from './screens/HomeScreen'   // <-- FIX 1: Added './screens/'
import MenuScreen from './screens/MenuScreen'   // <-- FIX 1: Added './screens/'
import ProductScreen from './screens/ProductScreen' // <-- FIX 1: Added './screens/'
// import './App.css' // Assuming you have App.css
// import 'bootstrap/dist/css/bootstrap.min.css' // Assuming you imported bootstrap in index.js or App.js

function App() {
  return (
    <Router>
      <Header />
      <main className='py-3'>
        <Container>
          <Routes>
            <Route path='/' element={<HomeScreen />} exact />
            <Route path='/menu' element={<MenuScreen />} />
            <Route path='/product/:id' element={<ProductScreen />} />
          </Routes>
        </Container>
      </main>
      <Footer />
    </Router>
  )
}

export default App