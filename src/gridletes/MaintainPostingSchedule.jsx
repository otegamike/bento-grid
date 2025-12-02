import React from 'react'
import postingSchedule from '../bento-grid-main/assets/images/maintain-posting-schedule.webp'

function MaintainPostingSchedule({ gridArea }) {
  return (
    <div className='maintain-posting-schedule items' style={{ gridArea: gridArea}}>
        <h2>Maintain a consistent posting schedule</h2>
        <img src={postingSchedule} alt="posting-schedule-img" />
    </div>
  )
}

export default MaintainPostingSchedule