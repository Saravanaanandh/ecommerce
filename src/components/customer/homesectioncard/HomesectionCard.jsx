import React from 'react'
import { useNavigate } from 'react-router-dom'

const HomesectionCard = ({data}) => {
  const navigate = useNavigate()
  return (
    <div onClick={()=>navigate(`/product/${1}`)} className='w-[15rem] h-[17rem] mx-3 p-5 rounded-lg shadow-lg shadow-gray-400 select-none'>
        <div className='w-[12rem]  h-[9rem] mx-auto'>
            <img className="w-full h-full object-cover object-top select-none" src={data.image} alt={data.title}/> 
        </div>
        <div className='mt-2 px-3'>
          <h4 className='font-bold text-xl'>{data.title}</h4>
          <p className='text-sm text-gray-600'>{data.title2}</p> 
        </div>
    </div>
  )
}

export default HomesectionCard