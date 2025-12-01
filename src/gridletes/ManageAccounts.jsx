import React from 'react'
import multipleAccounts from '../bento-grid-main/assets/images/manage-accounts.webp'

function ManageAccounts() {
  return (
    <div className='manage-accounts items' style={{ gridArea: 'box-4' }}>
        <img src={multipleAccounts} alt="multiple-accounts-img" />
        <h2>Manage multiple accounts and platforms.</h2>
    </div>
  )
}

export default ManageAccounts