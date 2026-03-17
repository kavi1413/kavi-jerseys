
import React from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  return (
    <div>
      <nav>

        <div className='cha' >
           
            <ul>
              <li className='nav'><Link to="./"><h2>Home</h2></Link></li>
              <li className='nav1'><Link to="About"><h2>Jerseys</h2></Link></li>
              <li className='nav2'><Link to="Contact"><h2>Signedbats</h2></Link></li>
              <li className='nav3'><Link to="Skill"><h2>Signedballs</h2></Link></li>
              <li className='nav3'><Link to="Skill"><h2>Aboutus</h2></Link></li>
              <li className='nav3'><Link to="Skill"><h2>Signin</h2></Link></li>
              <li className='nav3'><Link to="Skill"><h2>Shopnow</h2></Link></li>
            </ul>
          
        </div>
      </nav>
    </div>
  );
}
