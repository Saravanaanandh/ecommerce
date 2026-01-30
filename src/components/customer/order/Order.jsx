import React from 'react'
import {Grid} from '@mui/material'
import OrderCard from './OrderCard'
const Order = () => {

    const orderStatus = [
        {label:"On The Way", value:"on_the_way"},
        {label:"Delivered", value:"delivered"},
        {label:"Returned", value:"returned"},
        {label:"Cancelled", value:"cancelled"},
    ]
  return (
    <div className='mx-5 lg:mx-20 mt-10'>
        <Grid container spacing={4}>
            <Grid item size={{xs:3}}>
                <div className='p-5 border shadow-md rounded-lg shadow-gray-400'>
                    <h1 className='font-bold text-xl pb-5'>Filters</h1> 
                    <div className='space-y-3'>
                        {orderStatus.map((option)=>
                            <div className='flex items-center'>
                                <input id={option.value} defaultValue={option.value} type="checkbox" className='w-5 h-5'/>
                                <label htmlFor={option.value} className='ml-5 font-semibold opacity-60'>{option.label}</label>
                            </div>
                        )} 
                    </div> 
                </div>
            </Grid>
            <Grid item size={{xs:9}}>
                <div className='space-y-5'>
                    {[1,1,1,1,1].map((item)=> <OrderCard/>)}  
                </div>
            </Grid>
        </Grid>
    </div>
  )
}

export default Order