import React from 'react'
import scheduleImg from '../bento-grid-main/assets/images/schedule.webp'

function Schedule() {
  return (
    <div className='schedule items' style={{ gridArea: 'box-3' }}>
        <h2>Schedule to social media.</h2>
        <img src={scheduleImg} alt="schedule-img" />
        <p>Optimize post timings to publish content at the perfect time for your audience.</p>
    </div>
  )
}

export default Schedule