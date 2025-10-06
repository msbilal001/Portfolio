import React from "react";
import Header from "./Header";
import { Work_History } from "../constant/data";
// import { EducationData } from "../constant/data";

const Education = ({ education }) => {
  return (
    <div className="py-10" id={"education"}>
      <Header
        name={education ? "Education" : "Work History"}
        description={`Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum`}
      />
      {/* Education Items Grid */}
      <div className="bg-white">
        {Work_History.map((e) => (
          <div key={e.id} className="grid grid-cols-1 md:grid-cols-3  mt-10 p-10 gap-6 rounded shadow-sm ">
            <div className="col-span-1">
              <h3 className="text-[22px] font-semibold">
                {education ? "University of Toronto" : e.university}
              </h3>
              <p className="pt-4 text-[15px] text-gray-700">
                {education ? "Professor" : e.bahaiver}
                <span className="ml-4 text-white bg-[#FFB400] px-2 py-1 rounded inline-block mt-2 md:mt-0">
                  {education ? "1-sep-2023" : e.date}
                </span>
              </p>
            </div>
            <div className="col-span-2">
              <h3 className="text-[22px] font-semibold text-start pb-2">
                {education ? "Certificate of Web Training" : e.certificate}
              </h3>
              <p className="text-start max-w-full md:max-w-[536px] text-[15px] text-gray-700">
                {education
                  ? `Amet minim mollit non deserunt ullamco est
                   sit aliqua dolor do amet sint. Velit officia
                    consequat duis enim velit mollit. lorem ipsum`
                  : e.discription}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
