  import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const State = () => {
    var[name,setname]=useState(" hi")
    var [val,setval]=useState('')
    const inputHandler = (e)=>{
        console.log(e.target.value)
        setname(e.target.value)
    }
    const handlesubmit=()=>{
        setval(name)
    }
    return (
    <div> 
    <h3 style={{paddingTop:"50px"}}>WELCOME{val}</h3>
    <TextField variant='outlined' onChange={inputHandler}/>
    <br></br>
    <Button variant='text'onClick={handlesubmit}>submit</Button>
    </div>
  )
}

export default State