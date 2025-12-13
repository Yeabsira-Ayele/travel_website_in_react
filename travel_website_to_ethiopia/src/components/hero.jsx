
import React, { useState } from "react";


function Hero({openContact}){
   
    return(<>
       <div className="hero-container">
        <div className="hero-like-navbar">
            <p>Discover Ethiopia</p>
            <button onClick={openContact}>
                Plan Your Journey
            </button>
        </div>
        <div className="hero-content-container">
            <p>Explore Ethiopia's Ancient Treasures</p>
            <p>Journey through 3000  years of history, from the towering obelisks of <br/> Aksum to the rock-hewn churches of Lalibela, and discover wildlife found <br/> nowhere else on Earth.</p>
            <div className="btn">
                <button className="btn-one" onClick={openContact}>Start Planning</button>
                <button onClick={
                    () => window.location.href = "#culture"
                }
                 className="btn-two">Explore Heritage Sites</button>
            </div>
        </div>
       </div>
    </>)
}
export default Hero;