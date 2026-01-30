import React, { useRef, useState } from "react";
import HomeProductCard from "./HomeProductCard";
import AliceCarousel from "react-alice-carousel";
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';

const HomeCarousel = ({data, sectionName}) => {
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const responsive = {
    0: { items: 1 },
    720: { items: 3 },
    1024: { items: 5 },
  };

  const items = data.slice(0, 20).map((item, index) => <HomeProductCard key={index} product={item} />);
 
  const slidePrev = () => {
    carouselRef.current?.slidePrev();
  };

  const slideNext = () => {
    carouselRef.current?.slideNext();
  };

  const syncActiveIndex = ({item}) => { 
    setActiveIndex(item);
  };

  return (
    <div className="relative bg-[#f3f2f2]">
        <h3 className="font-extrabold p-5 text-2xl">{sectionName}</h3>
      <div className="relative px-5 lg:px-10  flex items-center justify-center">
        <AliceCarousel
          ref={carouselRef}  
          items={items}
          disableButtonsControls
          disableDotsControls
          responsive={responsive}
          activeIndex={activeIndex}
          onSlideChanged={syncActiveIndex} 
        />
      </div>
 
      {activeIndex !== 0 && (
        <button
          className="cursor-pointer border-[1px] p-1 text-center border-black rounded-full z-50 absolute top-[12rem] left-0 -translate-x-1/2"
          onClick={slidePrev}
        >
          <KeyboardArrowLeftIcon />
        </button>
      )}
 
      {activeIndex < items.length - 5 && (
        <button
          className="cursor-pointer border-[1px] p-1 text-center border-black rounded-full z-50 absolute top-[12rem] right-0 translate-x-1/2"
          onClick={slideNext}
        >
          <KeyboardArrowRightIcon />
        </button>
      )}
    </div>
  );
};

export default HomeCarousel;
