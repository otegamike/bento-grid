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
    <>
      <div className='grid'>
        <SocialMedia grid-area="SocialMedia"/>
        <ManageAccounts grid-area="ManageAccounts"/>
        <MaintainPostingSchedule grid-area="MaintainPostingSchedule"/>
        <Schedule grid-area="Schedule"/>
        <GrowFollower grid-area="GrowFollower"/>
        <GrowAudience grid-area="GrowAudience"/>
        <Createpost grid-area="Createpost"/>
        <WriteContent grid-area="WriteContent"/>

      </div>
    </>
  )
}

export default App
