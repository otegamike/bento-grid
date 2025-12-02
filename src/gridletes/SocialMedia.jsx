import React from 'react'
import star from '../bento-grid-main/assets/images/five-stars.webp'

function SocialMedia({ gridArea }) {
  return (
    <div className='social-media items' style={{ gridArea : gridArea}}> 
        <div className='social-text'>Social Media <span className="highlighted"> 10x </span> <span className="italic">Faster</span> with AI</div>
        <img src={star} alt="star" className="star" />
        <div className="rating-text">Over 4,000 5-star reviews</div>
    </div>
   
  )
}

export default SocialMedia