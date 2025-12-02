import React from 'react'
import createpost from '../bento-grid-main/assets/images/create-post.webp'

function Createpost({ gridArea }) {
  return (
    <div className='createpost items' style={{ gridArea: gridArea}}>
        <div className="text">
            Create and Schedule content <span className="textcolor">quicker</span>.
        </div> 
        <div className="createbtn">
            <img className='create-btn-img' alt='create-btn-img' src={createpost}/> 
        </div>
    </div>
  )
}

export default Createpost