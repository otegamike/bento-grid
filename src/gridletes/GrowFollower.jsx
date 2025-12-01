import React from 'react'
import growFollower from '../bento-grid-main/assets/images/grow-followers.webp'

function GrowFollower() {
  return (
    <div className='grow-followers items' style={{ gridArea: 'box-8' }}>
        <img src={growFollower} alt="grow-followers-img" className="grow-followers-img" />
        <h2>Grow followers with non-stop content.</h2>
    </div>
  )
}

export default GrowFollower