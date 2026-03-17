import React from 'react'
import { Link } from 'react-router-dom'

 function Signedballs() {
  return (
    <div className='ro'>
      <ul>
        <li><Link to="/" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
        <li><Link to="/Jerseys" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
        <li><Link to="/Signedbats" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
        <li><Link to="/Signedballs" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
        <li><Link to="/Aboutus" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
        <li><Link to="/Signin" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
        <li><Link to="/Shopenow" style={{textDecoranation:"none",colour:"chocolate"}}></Link></li>
      </ul>
      <h4>Home page</h4>
    </div>
  )
}
export default Signedballs