import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Fashion Store</h2>
      <ul>
        <li><Link to="/makeup">Makeup</Link></li>
        <li><Link to="/clothes">Clothes</Link></li>
        <li><Link to="/sunglasses">Sunglasses</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;

