import React from 'react'
import './productcardcss.css'
import { useNavigate } from 'react-router-dom'
const ProductCard = ({product}) => {
  const navigate = useNavigate()
  return (
    <div onClick={()=> navigate(`/product/${1}`)}  className='relative card m-3 py-3 w-60 rounded-lg  shadow-lg  shadow-gray-500 transition-all duration-300'>
        <div className='image mx-auto p-1 h-[15rem]'>
            <img className="w-full h-full object-cover object-top rounded-lg" src={product.image} alt="" />
        </div>
        <div className='bg-white text-black text space-y-1 p-3'>
            <p className='font-bold text-2xl'>{product.brand}</p>
            <p className='text-gray-900'>{product.title}</p>
            <div className='flex justify-between'>
                <p className='font-bold text-xl'>{product.selling_price} <span className='line-through text-sm text-gray-700'>{product.price}</span></p>
                <p className='text-green-800 font-bold text-xl'>{product.disscount}</p> 
            </div> 
        </div>
    </div>
  )
}

export default ProductCard