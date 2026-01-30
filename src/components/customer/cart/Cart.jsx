import React from 'react'
import CartItem from './CartItem'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'

const Cart = () => {
  return (
    <div className='mx-5 lg:mx-20 lg:grid lg:grid-cols-3 space-x-5'> 
            <div className='col-span-2'>
                {[1,1,1,1].map((item)=><CartItem/>)}
            </div>
            <div className='mt-5 border p-5 h-[25rem] rounded-lg shadow-lg'>
                <div className='px-3 space-y-5'>
                    <h1 className='text-xl font-bold uppercase'>Price Details</h1>
                    <hr />
                    <div className='flex justify-between my-3 font-bold'>
                        <p>Price (3 items)</p> 
                        <p>₹4999</p>
                    </div>
                    <div className='flex justify-between my-3 font-bold'>
                        <p>Discount</p> 
                        <p>- ₹3419</p>
                    </div>
                    <div className='flex justify-between my-3 font-bold'>
                        <p>Delivery Charge</p> 
                        <p className='text-green-700'>FREE</p>
                    </div>
                    <hr />
                    <div className='flex justify-between my-3 font-bold'>
                        <p className='text-green-700 text-xl'>Total Amount</p> 
                        <p className='text-green-700'>₹1580</p>
                    </div>
                    <Button variant="contained" fullWidth sx={{bgcolor:"#eac003",color:"black", fontSize:"1.2rem", px:10,py:3,fontWeight:"bold", mt:5}}>
                        Check Out
                    </Button>
                </div>
            </div> 
    </div>
  )
}

export default Cart