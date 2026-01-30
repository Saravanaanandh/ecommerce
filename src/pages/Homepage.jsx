import React from 'react'
import MainCarosal from '../components/customer/maincarosal/MainCarosal.jsx'
import HomesectionCarousel from '../components/customer/HomesectionCarousel/HomesectionCarousel.jsx'
import { sareePage1 } from '../data/Saree/page1.js'

const Homepage = () => {
  return (
    <div>
        <MainCarosal/>
        <div className='space-y-5 py-10 mx-20'>
            <HomesectionCarousel data={sareePage1} title={"Women's Sarees"}/>
            <HomesectionCarousel data={sareePage1} title={"Men's Shirts"}/>
            <HomesectionCarousel data={sareePage1} title={"Kids' Wear"}/>
            <HomesectionCarousel data={sareePage1} title={"Home Decor"}/>
            <HomesectionCarousel data={sareePage1} title={"Electronics"}/>
        </div>
    </div>
  )
}

export default Homepage