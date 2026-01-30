import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { maincarosaldata } from '../../../data/MaincarosalData/maincarosaldata'; 

const items = maincarosaldata.map((item)=> <img className='w-full' src={item.image} role='presentation' alt=''/>)

const MainCarosal = () => (
    <AliceCarousel 
        items={items}  
        autoPlay
        autoPlayInterval={1000}
        infinite 
        disableButtonsControls 
    />
);

export default MainCarosal;