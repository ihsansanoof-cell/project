import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

const Api = () => {
  const [product, setProduct] = useState([])

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then((res) => {
        console.log(res.data)
        setProduct(res.data)
      })
  }, [])

  return (
    <div>
      <h2><b>API Products</b></h2>
    <Grid container spacing={2}>
      {product.map((item) => (
        <Card sx={{ maxWidth: 345, marginBottom: 2 }} key={item.id}>
          <CardMedia
            sx={{ height: 140 }}
            image={item.image}
            title={item.title}
          />
          <CardContent>
            <Typography gutterBottom variant="h6">
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {item.description}
            </Typography>
          </CardContent>
          <CardActions>
            <Button size="small">Price: ${item.price}</Button>
          </CardActions>
        </Card>
    
      ))}
      </Grid>
    </div>
  )
}

export default Api
