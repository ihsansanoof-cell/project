import React, { useState } from 'react'
import { Button } from '@mui/material'

const Counter = () => {
  const [count, setCount] = useState(0)

  return (
    <div style={{ padding: '20px' }}>
      <h2>Counter: {count}</h2>

      <Button
        variant="contained"
        color="success"
        onClick={() => setCount(count + 1)}
      >
        +
      </Button>

      &nbsp;&nbsp;

      <Button
        variant="contained"
        color="error"
        onClick={() => setCount(count - 1)}
      >
        -
      </Button>
    </div>
  )
}

export default Counter
