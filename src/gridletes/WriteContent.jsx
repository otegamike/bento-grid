import React from 'react'
import writeContent from '../bento-grid-main/assets/images/write-content.webp'

function WriteContent({ gridArea }) {
  return (
    <div className='write-content items' style={{ gridArea: gridArea }}>
        <h2>Write your content using AI.</h2>
        <img src={writeContent} alt="write-content-img" />
    </div>
  )
}

export default WriteContent