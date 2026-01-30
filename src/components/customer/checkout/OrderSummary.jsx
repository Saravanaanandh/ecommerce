import React from 'react'
import AddressCard from './AddressCard'
import CartItem from '../cart/CartItem'
import Button from '@mui/material/Button'

const OrderSummary = () => {
  return (
    <div>
        <div className='w-full border rounded-lg'>
            <div className='bg-white p-4 rounded-lg shadow-md space-y-3'>
                <h1 className='text-lg font-bold mb-2 uppercase'>Delivery Address</h1>
                <div>
                    <h3 className='text-lg font-semibold mb-2'>Saravana kumar</h3>
                    <p className='text-gray-700'>87 c, palakudi east street,</p> 
                    <p className='text-gray-700'>watrap - 626 132 , tamil nadu.</p>
                </div>
                <div>
                    <h3 className='text-lg font-semibold mb-2'>Phone Number</h3>
                    <p className='text-gray-700'>+91 9876543210</p> 
                </div> 
            </div>
        </div>

         <div className='lg:grid lg:grid-cols-3 space-x-5'> 
            <div className='col-span-2'>
                {[1,1].map((item)=><CartItem/>)}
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
                        Place Order
                    </Button>
                </div>
            </div> 
        </div>
    </div>
  )
}

export default OrderSummary