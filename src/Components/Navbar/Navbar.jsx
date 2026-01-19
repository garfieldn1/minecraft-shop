import React from 'react'
import mineicon from "../../Assets/mine-icon.svg"
import user from "../../Assets/user.svg"
import { Link } from 'react-router-dom';
import "./Navbar.css"
import useCartStore from "../../Store/cartStore";

const Navbar = () => {
  const cart = useCartStore((state) => state.cart);
  return (
    <div className='navbar-big'>
      <Link to="/"><img className='minelogo' src={mineicon} alt="minecraft-icon" /></Link>

      <span className='mine-links'>
        <Link className='minelink' to="/">Home</Link>
        <Link className='minelink' to="/Shop">Shop</Link>
        <Link className='minelink' to="/Cart">Cart {cart.length > 0 && (<span className='cartlenth'>{cart.length}</span>)}</Link>
        <Link className='minelink' to="/About">About</Link>
        <Link className='minelink' to="/Contact">Contact</Link>
      </span>

      <button className='pro'>
        <img className='user' src={user} alt="user" />
        <h2>Profile</h2>
      </button>
    </div>
  )
}

export default Navbar