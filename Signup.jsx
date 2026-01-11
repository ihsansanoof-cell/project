
import { TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
        <h3><br/>Signup<br/></h3>
        <TextField label="name" variant='outlined'/><br/><br/>
        <TextField label="password" variant='filled'/><br/><br/>
        <TextField label="conmfirm password" variant='standard'/><br/><br/>
      <a href='www.google.com'>forget password</a><br/><br/>
        <button>signup</button>
    </div>
  )
}

export default Signup