import React from 'react'
import "./Home.css"
import banner from "../../Assets/banner.jpg"

const Home = () => {
  return (
    <div className='hbig'>
      <div className='hdiv'>
        <span>
          <h1>
           MINECRAFT
          </h1>
          <h3>Craft, Explore, Survive.</h3>

          <button className='minebtn'>Start your adventure</button>
        </span>

        <img className='banner' src={banner} alt="banner" />
      </div>
    </div>
  )
}

export default Home