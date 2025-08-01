import React from 'react'
import './Home.css'
import profileImg from "../../assets/logo.png";

const Home = () => {
  return (
    <div>
      <section className="home">
        <div className="home-content">
<h1> TrendHub</h1>
            <h2>Your Fashion Destination</h2>
            <p class="text">
                Welcome to TrendHub ✨  
Your one-stop destination for trendy fashion, beauty, and lifestyle essentials!

             </p>
             <button className="home-btn">More</button>
        </div>
        <div className="home-img">
            <img src={profileImg} alt="Alisha Nepal"/>

        </div>
      </section>
    </div>
  )
}

export default Home
