import { useState } from 'react'
import './App.css'
import Createpost from './gridletes/Createpost'
import SocialMedia from './gridletes/SocialMedia' 
import GrowAudience from './gridletes/GrowAudience' 
import GrowFollower from './gridletes/GrowFollower'
import MaintainPostingSchedule from './gridletes/MaintainPostingSchedule'
import ManageAccounts from './gridletes/ManageAccounts'
import Schedule from './gridletes/Schedule'
import WriteContent from './gridletes/WriteContent'

function App() {

  return (
    <div className="app">
      <div className='grid'>
        <SocialMedia gridArea="social-media" />
        <ManageAccounts gridArea="Manage-accounts" />
        <MaintainPostingSchedule gridArea="maintain-schedule" />
        <Schedule gridArea="schedule" />
        <GrowFollower gridArea="grow-follower" />
        <GrowAudience gridArea="grow-audience" />
        <Createpost gridArea="create-post" />
        <WriteContent gridArea="write-content" />

      </div>
    </div>
  )
}

export default App
