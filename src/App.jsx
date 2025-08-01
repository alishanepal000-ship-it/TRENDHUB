
import './App.css'
import About from './Components/About/About';
import Home from './Components/Home/Home';
import Contact from './Components/Contact/Contact'
import Product from './Components/Product/component/Product';
import Navbar from './Components/Navbar/Navabar';
import { Route, Routes } from 'react-router-dom';
import Makeup from './Components/Product/Pages/Makeup';
import Clothes from './Components/Product/Pages/Clothes';
import Sunglasses from './Components/Product/Pages/Sunglasses';
import Login from './Components/Login/Login';



function App() {
  
  return (
    <>
    <Navbar/>
  

     <Routes>
      <Route path='/contact'element={<Contact/>}/>
    
      <Route path='/'element={<Home/>}/>
    
      <Route path='/about'element={<About/>}/>
      <Route path='/contact'element={<Contact/>}/>
      <Route path='/Product'element={<Product/>}/>
      <Route path='/makeup' element={<Makeup/>} />
      <Route path='/clothes' element={<Clothes/>} />
      <Route path='/sunglasses' element={<Sunglasses />} />
      
      
.    </Routes>


    </>
  );
}

export default App
