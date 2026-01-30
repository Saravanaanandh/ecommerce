import Button from '@mui/material/Button'
import React from 'react'

const AddressCard = () => {
  return ( 
    <div className='bg-white p-4 space-y-3 border rounded-md mb-2'>
        <div>
            <h3 className='text-lg font-semibold mb-2'>Saravana kumar</h3>
            <p className='text-gray-700'>87 c, palakudi east street, watrap - 626 132 , tamil nadu.</p> 
        </div>
        <div>
            <h3 className='text-lg font-semibold mb-2'>Phone Number</h3>
            <p className='text-gray-700'>+91 9876543210</p> 
        </div> 
    </div> 
  )
}

export default AddressCard