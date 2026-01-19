import React from 'react'
import "./Footer.css"
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className='fany'>
      <footer className="mc-footer">
        <div className="footer-content">
          <p className="footer-title">Minecraft World</p>

          <nav className="footer-links">
            <Link className='minelink' to="/">Home</Link>
            <Link className='minelink' to="/Shop">Shop</Link>
            <Link className='minelink' to="/Cart">Cart</Link>
            <Link className='minelink' to="/About">About</Link>
            <Link className='minelink' to="/Contact">Contact</Link>

          </nav>

          <p className="footer-copy">
            © 2026 Minecraft World. Made by <span style={{color:"orange"}}>Garfield</span>.
          </p>
        </div>
      </footer>

    </div>
  )
}

export default Footer