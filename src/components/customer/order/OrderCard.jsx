import { Grid } from '@mui/material'
import React from 'react'
import AdjustIcon from '@mui/icons-material/Adjust';
import OfflinePinIcon from '@mui/icons-material/OfflinePin';
import { useNavigate } from 'react-router-dom';
const OrderCard = () => {
    const navigate = useNavigate()
  return (
    <div onClick={()=> navigate(`/order/${1}`)} className='p-5 border shadow-md rounded-lg shadow-gray-400 hover:shadow-xl'>
        <Grid container spacing={3} sx={{justifyContent:"space-between", alignItems:"center"}}>
            <Grid item size={{xs:6}}>
                <div className='flex space-x-5'>
                    <div className='w-40 h-40'>
                        <img className='w-full h-full object-cover object-top' src="https://rukminim1.flixcart.com/image/612/612/xif0q/lehenga-choli/y/g/m/l-sleeveless-shset95222-shae-by-sassafras-original-imaggjzkwyyyezzg.jpeg?q=70" alt="" />
                    </div>
                    <div className='space-y-3'>
                        <h2 className='font-bold text-xl'>Product Name</h2>
                        <p className='text-sm text-gray-500'>Size: L,white</p>
                        <p className='text-sm text-gray-500'>Seller: crishtaliyo 2 fashion</p> 
                        <div className="flex items-center space-x-5 mt-5">
                            <p className='text-xl font-bold '>₹ 199</p>
                            <p className='text-md text-gray-600 line-through'>₹ 499</p>
                            <p className='text-xl font-bold text-green-700'>50% off</p>
                        </div>
                    </div>
                </div> 
            </Grid>
            <Grid item size={{xs:2}}>
                <p className='text-xl opacity-70'>₹ 1999</p>
            </Grid>
            <Grid item size={{xs:4}}> 
                <div>
                    {false && (
                        <div>
                            <p><OfflinePinIcon sx={{color:"green"}}/>  Delivered on February 03, 2025</p>
                            <p className='opacity-70'>Your item Has been Delivered</p>
                        </div>
                    )}
                    {
                        true && (
                            <div>
                                <p><AdjustIcon sx={{color:"green"}}/> Expected Delivery on March 03, 2025</p>
                                <p className='opacity-70'>Your item Has been Delivered</p>
                            </div>
                        )
                    }
                </div>
            </Grid>
        </Grid>
    </div>
  )
}

export default OrderCard