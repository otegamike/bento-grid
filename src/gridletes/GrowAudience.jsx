import React from 'react'
import audiencePhotos from '../bento-grid-main/assets/images/grow-audience.webp'

function GrowAudience({ gridArea }) {
  return (
    <div className='grow-audience-section items' style={{ gridArea: gridArea }}>
        <h1>&gt;56% </h1>
        <h5>faster audience growth</h5>
        <img src={audiencePhotos} alt="audience-photos" className="audience-photos" />
    </div>
  )
}

export default GrowAudience