import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import React from 'react'

const Footer = () => {
  return (
    <div className='bg-black text-white text-center mt-10 py-10'>
        <Grid container className=" flex justify-around" sx={{bgcolor:"black", color:"white", py:10}}>
            <Grid item className="flex flex-col" xs={12} sm={6} md={3}>
                <Typography variant='h4' className='pb-5'>Company</Typography>
                <Button className="pb-5" variant="h6" gutterbutton>About</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Blog</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Partner</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Press</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Jobs</Button>
            </Grid> 
            <Grid item className="flex flex-col" xs={12} sm={6} md={3}>
                <Typography variant='h4' className='pb-5'>solutions</Typography>
                <Button className="pb-5" variant="h6" gutterbutton>Marketing</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Analytics</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Commerce</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Insights</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Support</Button>
            </Grid> 
            <Grid item className="flex flex-col" xs={12} sm={6} md={3}>
                <Typography variant='h4' className='pb-5'>Documentation</Typography>
                <Button className="pb-5" variant="h6" gutterbutton>Guides</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Api status</Button> 
            </Grid> 
            <Grid item className="flex flex-col" xs={12} sm={6} md={3}>
                <Typography variant='h4' className='pb-5'>Legal</Typography>
                <Button className="pb-5" variant="h6" gutterbutton>Claim</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Privacy</Button>
                <Button className="pb-5" variant="h6" gutterbutton>Terms</Button> 
            </Grid>

        </Grid>
        <Grid item xs={12}>
            <Typography variant='h6'>&copy; 2024 Your Company. All rights reserved.</Typography>
        </Grid> 
    </div>
  )
}

export default Footer