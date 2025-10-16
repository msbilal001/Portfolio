// import Header from "./Header";
// import { RecomendationData } from "../constant/data";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const Recommendations = () => {
//   const settings = {
//     arrows: false,
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 2000,
//     appendDots: (dots) => (
//       <ul className="flex justify-center space-x-2 py-3 text-orange-600">
//         {dots}
//       </ul>
//     ),
//     responsive: [
//       {
//         breakpoint: 1280, // large tablets or small desktops
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 1024, // tablets
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 768, // mobile landscape
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//       {
//         breakpoint: 480, // small mobile phones
//         settings: {
//           slidesToShow: 1,
//           dots: true,
//           arrows: false,
//         },
//       },
//     ],
//   };

//   return (
//     <div id="recomendation" className="w-full px-4">
//       <Header
//         name="Recommendations"
//         description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."
//       />
//       <Slider {...settings}>
//         {RecomendationData.map((card) => (
//           <div key={card.id} className="px-3">
//             <div className="bg-white shadow-md rounded-lg p-6 text-center h-full">
//               <img
//                 src={card.rating}
//                 alt="rating"
//                 className="w-full max-w-[180px] mx-auto py-3"
//               />
//               <h2 className="font-bold text-lg mb-2 text-start">
//                 {card.title}
//               </h2>
//               <p className="text-gray-600 mb-6 text-start">
//                 {card.description}
//               </p>
//               <div className="flex items-center gap-3">
//                 <img
//                   src={card.userposter}
//                   alt="user"
//                   className="w-14 h-14 rounded-full object-cover"
//                 />
//                 <div className="text-left">
//                   <h3 className="text-[18px] font-semibold">{card.username}</h3>
//                   <p className="text-sm text-gray-500 text-[15px]">
//                     {card.feild}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default Recommendations;



import Header from "./Header";
import { RecomendationData } from "../constant/data";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Recommendations = () => {
  const settings = {
    arrows: false,
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    cssEase: "ease-in-out",
    appendDots: (dots) => (
      <ul className="flex justify-center space-x-2 py-3 text-orange-600">
        {dots}
      </ul>
    ),
    responsive: [
      {
        breakpoint: 1280, // small desktops or large tablets
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1024, // tablets
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768, // mobile landscape
        settings: {
          slidesToShow: 1,
          centerMode: false,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 480, // small mobile
        settings: {
          slidesToShow: 1,
          dots: true,
          arrows: false,
          centerMode: false,
          centerPadding: "0px",
        },
      },
    ],
  };

  return (
    <div id="recommendation" className="w-full px-4 sm:px-6 lg:px-10 py-10">
      {/* ✅ Header Section */}
      <Header
        name="Recommendations"
        description="Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit."
      />

      {/* ✅ Slider Section */}
      <Slider {...settings}>
        {RecomendationData.map((card) => (
          <div key={card.id} className="px-3">
            <div className="bg-white shadow-md rounded-2xl p-6 text-center h-full transition-transform hover:scale-[1.02] duration-300">
              <img
                src={card.rating}
                alt="rating"
                className="w-full max-w-[150px] mx-auto py-3"
              />
              <h2 className="font-bold text-lg mb-2 text-left">
                {card.title}
              </h2>
              <p className="text-gray-600 mb-6 text-left text-sm sm:text-base">
                {card.description}
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={card.userposter}
                  alt="user"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <div className="text-left">
                  <h3 className="text-[16px] sm:text-[18px] font-semibold">
                    {card.username}
                  </h3>
                  <p className="text-sm text-gray-500">{card.feild}</p>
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
