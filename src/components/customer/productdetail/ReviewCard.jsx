import Avatar from '@mui/material/Avatar'
import Grid from '@mui/material/Grid'
import Rating from '@mui/material/Rating'
import React from 'react' 
const ReviewCard = () => {
  return (
    <div>
        <Grid container className="space-x-3 p-2" sx={{boxShadow:1}}>
            <Grid item xs={2} className="pt-2">
                <Avatar sx={{bgcolor:"purple", color:"white"}}>S</Avatar>
            </Grid>
            <Grid item xs={10}>
                <h3 className='font-bold text-lg '>Saravana</h3> 
                <Rating name="read-only" size='small' value={4} readOnly />
                <p className='text-gray-600 text-md'>This is a great product. I really liked it and would recommend it to others.</p>
            </Grid>
        </Grid>
    </div>
  )
}

export default ReviewCard