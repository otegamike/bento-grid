import React from 'react'
import writeContent from '../bento-grid-main/assets/images/write-content.webp'

function WriteContent() {
  return (
    <div className='write-content items' style={{ gridArea: 'box-6' }}>
        <h2>Write your content using AI.</h2>
        <img src={writeContent} alt="write-content-img" />
    </div>
  )
}

export default WriteContent