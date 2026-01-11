import { Button } from '@mui/material'
import React, { use, useState } from 'react'

const Name = () => {
  var[initial, setInitial]=useState()
    const input=()=>{
        setInitial("REACT")
    }
    const input1=()=>{
        setInitial("ANGULAR")
    }
    const input2=()=>{
        setInitial("NEXT")
    }

  return (
    <div>
      <br></br>
      <h1>WELCOME TO {initial}</h1>
        <Button variant="contained" color='primary' onClick={input}>REACT</Button>
        <Button variant="contained" color='secondary' onClick={input1}>ANGULAR</Button>
        <Button variant="contained" color='success' onClick={input2}>NEXT</Button>
    </div>
  )
}


export default Name
