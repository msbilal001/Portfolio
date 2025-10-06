import React from "react";
import Header from "./Header";
import { RecomendationData } from "../constant/data";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Recommendations = () => {
  // For Carousel.
  var settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    appendDots: (dots) => (
        <ul className="text-orange-600 w-8 h-8 flex m-auto py-3 "> {dots} </ul>
    ),
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div id="recomendation">
      <Header
        name=" Recommendations"
        description={`Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum`}
      />
      <Slider {...settings}>
        {RecomendationData.map((card) => (
          <div key={card.id} className="px-3">
            `{" "}
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <img src={card.rating} alt="rating" className="w-[180px] py-3" />
              <h2 className="font-bold text-lg mb-2 text-start">
                {card.title}
              </h2>
              <p className="text-gray-600 mb-6 text-start">
                {card.description}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={card.userposter}
                  alt="user"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="text-left">
                  <h3 className="text-[18px] font-semibold">{card.username}</h3>
                  <p className="text-sm text-gray-500 text-[15px]">
                    {card.feild}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Recommendations;
