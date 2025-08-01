import React from 'react'
import './Navbar.css'
import {Link} from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const navbar = () => {
  return (
    <div className='navBar'>
      
       <h1 className="logo">TrendHub</h1>
       <div className='navBar-list'>
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About</Link>
        <Link to="/product">Product</Link>
        </div >
        <div>
          <Link to= "/Login">
            <button>Login</button>
          </Link>
          

        </div>
        
</div>




        
        
    
  )
}

export default navbar
