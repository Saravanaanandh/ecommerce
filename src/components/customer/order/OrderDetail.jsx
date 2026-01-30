import React from 'react'
import AddressCard from './../checkout/AddressCard'
import { Box, Button, Grid, Step, StepLabel, Stepper } from '@mui/material'
import StarBorderIcon from '@mui/icons-material/StarBorder';
import OrderDetailCard from './OrderDetailCard';

const OrderDetail = ({activeStep}) => {
    
    
    const steps = ["Placed","Order Confirmed","Shipped","Out For Delivery", "Delivered"]
  return (
    <div className='mx-5 lg:mx-20 mt-10'>
        <AddressCard/>
        <div className='my-10 flex gap-5 flex-wrap'>
            <Box sx={{ width: '100%' }}>
                <Stepper activeStep={activeStep} alternativeLabel>
                {steps.map((label) => (
                    <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
                </Stepper>
            </Box>
            {true && 
                <Button variant="contained" sx={{bgcolor:"transparent",color:"purple",fontWeight:"semibold"}}>
                    Cancel Order
                </Button>
            }
        </div>
        <div className='space-y-5'>
            {[1,1,1,1].map((item)=> <OrderDetailCard/>)}
        </div>
    </div>
  )
}

export default OrderDetail