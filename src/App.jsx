import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Content from './Components/Content'
import Login from './Components/Login'
import Home from './Components/Home'
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom'
import Products from './Components/Products'
import ProductDetails from './Components/ProductDetails'
import ProductList from './Components/ProductList'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'  
import NavBar from './Components/Navbar'
import NotFound from './Components/NotFound'

function App() {
  let user = "Success"

  return (
    <>      
      <Router>     
        <NavBar/>
        <Routes>
          <Route path = "/" element= { <Home/> } />
          <Route path = "/products" element= {<Products/>}>
            <Route index element= { <ProductList/> } />
            <Route path = "details" element = { <ProductDetails/> } />
            <Route path = "list" element = {<ProductList/>}/>
          </Route>
          <Route path = "/login/:newUser" element= {<Login/>}/>
          <Route path = "/content" element= { <Content/>}/>
          <Route path = "*" element = { <NotFound/> }/>
        </Routes>
      </Router>
    </>
  )
}

export default App
