import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className='home-container'>

      {/* Hero Section */}
      <div className="hero">
        <h1>Chennai Super Kings Memorabilia</h1>
        <h3>Own a piece of CSK history 💛</h3><br />
        <Link to="/Shopenow">
          <button className="btn">Shop Now</button>
        </Link>
      </div>

      {/* Footer Section */}
<footer className="footer">
  <div className="footer-content">
    <p>© 2026 Chennai Super Kings Official Store</p>
    <p>
      Follow us: 
      <a href="https://www.facebook.com/ChennaiSuperKings" target="_blank" rel="noreferrer"> Facebook </a> | 
      <a href="https://twitter.com/ChennaiIPL" target="_blank" rel="noreferrer"> Twitter </a> | 
      <a href="https://www.instagram.com/chennaisuperkings/" target="_blank" rel="noreferrer"> Instagram </a>
    </p>
  </div>
</footer>

    </div>
  )
}

export default Home