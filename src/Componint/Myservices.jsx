import React from "react";
import { MYServices_Data } from "../constant/data";
import { ChevronRight } from "lucide-react";
import Header from "./Header";

const Myservices = () => {
  return (
    <div id="services">
      <Header
        name={"My Services"}
        description={`Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum`}
      />
      <div className="flex gap-6 items-center flex-wrap justify-between  ">
        {MYServices_Data.map((e) => (
          <div
            key={e.id}
            className="bg-white p-7 flex justify-center lg:h-[250px]
                         items-center rounded-lg border border-transparent
                         shadow hover:border hover:border-gray-400 hover:shadow-xl lg:w-[435px] w-full flex-col "
          >
            {e.id === 6 ? null : <img src={e.icon} alt="icon" />}

            <h2 className="py-2 text-[30px] font-bold">{e.title}</h2>
            <p className="py-2 text-[18px]">{e.lorem}</p>
            {e.id === 6 && (
              <p className="py-2 pb-2 text-orange-500 flex items-center  cursor-pointer">
                Order Now <ChevronRight />
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Myservices;
