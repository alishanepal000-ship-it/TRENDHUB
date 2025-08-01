import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './NavBar';
import { Link } from 'react-router-dom';
const Product = () => {
  return (
    <div>
      {/* <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/makeup" element={<Makeup />} />
          <Route path="/clothes" element={<Clothes />} />
          <Route path="/sunglasses" element={<Sunglasses />} />
        </Routes>
      </div>
    </Router> */}
    <p class="ps"> Proudct Section</p>
    <div className='navBar-list'>
            <Link to="/sunglasses">Sunglasses</Link>
            <Link to="/clothes">Clothes</Link>
            <Link to="/makeup">Makeup</Link>


            
            </div >

      
    </div>
    
  )
}

export default Product
