
import {Routes, Route} from 'react-router'
import Home from '../Pages/Customer/Home.jsx'
import Register from "../Pages/Auth/Register.jsx"
import Login from "../Pages/Auth/Login.jsx"
import Product from '../Pages/Customer/Product.jsx'
function AllRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home/>}/>
      {/* Auth Routes */}
      <Route path="/login" element={<Login/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path='/products' element={<Product />} />
    </Routes>
  )
}

export default AllRoutes