import React from 'react'
import bannerImg from "../../assets/footer.png";

const Footer = () => {
  return (
    <div className='footerSection'>
       <div className="bannerBox">
        <img src={bannerImg} alt="banner" />
      </div>
    </div>
  )
}

export default Footer