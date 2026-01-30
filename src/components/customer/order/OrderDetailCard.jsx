import React from 'react'
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { Grid } from '@mui/material';

const OrderDetailCard = () => {
  return (
    <div className='px-5 lg:px-10 py-2 lg:py-5 rounded-lg border shadow-md shadow-gray-400'>
        <Grid container sx={{justifyContent:"space-between", alignItems:"center"}}>
                <Grid item size={{xs:8}}>
                    <div className='flex space-x-7'>
                        <div className='w-40 h-40'>
                            <img className='w-full h-full object-cover object-top' src="https://rukminim1.flixcart.com/image/612/612/xif0q/lehenga-choli/y/g/m/l-sleeveless-shset95222-shae-by-sassafras-original-imaggjzkwyyyezzg.jpeg?q=70" alt="" />
                        </div>
                        <div className='space-y-2'>
                            <h2 className='font-bold text-xl'>Product Name</h2>
                            <p className='text-sm text-gray-500'>Size: L,white</p>
                            <p className='text-sm text-gray-500'>Seller: crishtaliyo 2 fashion</p> 
                            <p className='opacity-60 '>Quantity: 1</p>
                            <p className='text-xl font-bold '>Total :  ₹ 1999</p> 
                        </div>
                    </div> 
                </Grid>
                <Grid item size={{xs:4}}>
                    <div className='flex justify-end gap-3 text-purple-900'>
                        <StarBorderIcon/>
                        <p className='font-semibold text-lg '>Rate & Review Product</p>
                    </div>
                </Grid>
            </Grid>
    </div>
  )
}

export default OrderDetailCard