import Button from '@mui/material/Button'
import React from 'react'
import DeleteIcon from '@mui/icons-material/Delete';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import AddCircleIcon from '@mui/icons-material/AddCircle';
const CartItem = () => {
  return (
    <div className='border shadow-lg shadow-gray-500 rounded-lg my-5 p-5'>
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
        <div className='flex items-center space-x-5 mt-5 '>
            <div className='flex items-center gap-2'>
                <Button sx={{bgcolor:"transparent",color:"red",fontWeight:"bold"}}>
                    <RemoveCircleIcon sx={{fontSize:"2rem"}}/>
                </Button>
                <div className='px-5 py-1 text-lg rounded-md font-bold border border-dashed'>1</div>
                <Button sx={{bgcolor:"transparent",color:"green",fontWeight:"bold"}}>
                    <AddCircleIcon sx={{fontSize:"2rem"}}/>
                </Button>
            </div>
            <Button variant="contained" sx={{display:"flex",alignItems:"center",bgcolor:"purple",color:"white", px:10,py:3,fontSize:"1.2rem",fontWeight:"bold"}}>
            Remove &nbsp; <DeleteIcon/>
            </Button>
        </div>
    </div>
  )
}

export default CartItem