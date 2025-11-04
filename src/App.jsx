import {BrowserRouter as Router,Routes,Route}from "react-router-dom"
import './App.css'
import Home from "./HOME"
import Login from"./LOGIN"
import Product from"./PRODUCT"
import Calculator from "./CALCULATOR"
import About from "./ABOUT"
import PPP from "./components/ppp"
import NavBar from "./components/Navbar"
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
function App() {
  

  return (
    <Router>
      <NavBar/>
      <Routes>
        <Route path="/"element={<Home/>}/>
        <Route path="/login"element={<Login/>}/>
        <Route path="/product"element={<Product/>}/>
        <Route path="/calculator"element={<Calculator/>}/>
        <Route path="/about"element={<About/>}/>
        <Route path="/catagory" element={<PPP/>}/>
      </Routes>
    </Router>
  )
}

export default App
