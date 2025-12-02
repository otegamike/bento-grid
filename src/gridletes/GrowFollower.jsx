import React from 'react'
import growFollower from '../bento-grid-main/assets/images/grow-followers.webp'

function GrowFollower({ gridArea }) {
  return (
    <div className='grow-followers items' style={{ gridArea : gridArea}}>
        <img src={growFollower} alt="grow-followers-img" className="grow-followers-img" />
        <h2>Grow followers with non-stop content.</h2>
    </div>
  )
}

export default GrowFollower