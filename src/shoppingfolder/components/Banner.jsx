import React from 'react'
import bannerImg from "../../assets/GentsBanner.gif";

const Banner = () => {
  return (
    <div className='bannerSection'>
      <div className="bannerBox">
        <img src={bannerImg} alt="banner" />
      </div>
    </div>
  )
}

export default Banner