import React from "react";
import Header from "./Header";
import { ChevronRight } from "lucide-react";
import { BLOGSDATA } from "../constant/data";

const Blogs = () => {
  return (
    <div id="blogs">
      <Header
        name="Blogs"
        description={`Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum`}
      />

      <div className="lg:flex block gap-6 items-center justify-center py-10">
        {BLOGSDATA.map((item) => (
          <div key={item.id} className="lg:w-[510px] w-full h-[475px] bg-white rounded-md lg:my-0 my-4">
            <img 
              src={item.img}
              alt={item.img}
              className="w-full h-[300px] object-cover rounded-t-md"
            />
            <div className="p-4 text-start">
              <h3 className="text-[18px] font-bold">
                {item.title}
              </h3>
              <p className="text-[14px] ">
              {item.description}
              </p>
              <button className="flex text-[#FFB400] items-center py-3 pb-1">
                Lorem More <ChevronRight />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blogs;
