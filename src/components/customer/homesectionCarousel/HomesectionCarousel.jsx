import React, { useRef, useState } from "react";
import AliceCarousel from "react-alice-carousel";
import "react-alice-carousel/lib/alice-carousel.css";
import HomesectionCard from "../homesectioncard/HomesectionCard";
import { Button } from "@headlessui/react";
import ArrowCircleRightIcon from "@mui/icons-material/ArrowCircleRight";
const HomesectionCarousel = ({data, title}) => {
  const responsive = {
    0: { items: 1 },
    720: { items: 3 },
    1024: { items: 5.5 },
  };

  const [activeIndex, setActiveIndex] = useState(0);
  const carouselRef = useRef(null);

  const slidePrev = () => {
    carouselRef.current?.slidePrev();
  };

  const slideNext = () => {
    carouselRef.current?.slideNext();
  };

  const syncActiveIndex = ({ item }) => setActiveIndex(item);

  const items = data.map((_,index) => <HomesectionCard key={index} data={data[index]}/>);
  return (
    <div className="relative shadow-lg rounded-lg shadow-gray-400 p-5">
      <h2 className="font-bold text-2xl px-4">{title}</h2>
      <AliceCarousel
        ref={carouselRef}
        mouseTracking
        items={items}
        activeIndex={activeIndex}
        responsive={responsive}
        disableDotsControls
        disableButtonsControls
        onSlideChanged={syncActiveIndex}  
      />
      {
      activeIndex !== items.length - 5 && <Button 
        className="absolute top-1/2 translate-x-1/2 -translate-y-1/2 right-0 bg-white rounded-full shadow-lg shadow-gray-400 p-1 hover:bg-blue-100"
        onClick={slideNext}
      >
        <ArrowCircleRightIcon
          className="ml-auto text-blue-600 hover:scale-110 duration-300"
          fontSize="large"
        />
      </Button>
      }
      {activeIndex !== 0 && <Button 
        className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-full shadow-lg shadow-gray-400 p-1 hover:bg-blue-100"
        onClick={slidePrev}
      >
        <ArrowCircleRightIcon
          className="ml-auto text-blue-600 hover:scale-110 duration-300 rotate-180"
          fontSize="large"
        />
      </Button>
      }
    </div>
  );
};

export default HomesectionCarousel;
