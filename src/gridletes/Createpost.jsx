import React from 'react'
import createpost from '../bento-grid-main/assets/images/create-post.webp'

function Createpost() {
  return (
    <div className='createpost items' style={{ gridArea: 'box-1' }}>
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