import React from "react";
import Button from "./Button";
import { AboutData } from "../constant/data";
import { ArrowRight } from "lucide-react";

const About = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/assets/images/My_CV.jpg"; // <-- make sure your CV file is in 'public/assets/images/'
    link.download = "My_CV.pdf"; // <-- file name when downloaded
    link.click();
  };

  return (
    <div
      id="home"
      className="h-auto p-14 grid  gap-6 bg-white 
                md:grid-cols-2 lg:grid-cols-3 lg:mt-8 w-full"
    >
      <div className="flex flex-col justify-center col-span-1">
        {AboutData.map((e) => (
          <div key={e.id}>
            <h1 className="md:w-[480px] w-full text-3xl md:text-4xl lg:text-5xl font-bold text-start leading-snug max-w-2xl">
              {e.head}
            </h1>

            <p className="text-start w-full max-w-md mb-6 text-gray-600 mt-6">
              {e.lorem}
            </p>

            {/* Download CV Button */}
            <button
              onClick={handleDownload}
              className="bg-[#FFB400] text-white font-semibold px-6 py-3 rounded-lg hover:bg-yellow-500 transition duration-300 flex gap-3 mt-[60px]"
            >
              Download CV <ArrowRight/>
            </button>
          </div>
        ))}
      </div>

      {/* Right Content (Image Section) */}
      <div className="col-span-1 lg:col-span-2 flex justify-center overflow-hidden rounded-4 w-full ">
        <img
          src="assets/images/Myself.jpg"
          alt="Me"
          className="w-full lg:w-[650px] rounded-lg shadow 
                 hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  );
};

export default About;
