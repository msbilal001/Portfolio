import { Plus } from "lucide-react";
import React from "react";
import { CONTACTDATA } from "../constant/data";
import Form from "./Form";

const Contact = () => {
  return (
    <div className="lg:flex block gap-6 justify-center py-6" id="contact">
      <div className="lg:w-[870px] w-full ">
        <h2 className="py-2 pb-2 text-[25px] text-satrt font-bold text-start">
          Leave Us Your Info
        </h2>
        <Form />
      </div>
      <div className="lg:w-[470px] w-full">
        <h2 className="py-2 pb-2 text-[25px] text-satrt font-bold text-start">
          Contact Information
        </h2>
        <div className="flex  flex-col gap-4">
          {CONTACTDATA.map((e) => (
            <div
              key={e.id}
              className="w-full h-[185px] p-4 bg-white rounded-md"
            >
              <button className="w-[40px] flex items-center justify-center m-auto mt-4 h-[40px] bg-[#FFB400] rounded-full p-1">
                {e.icon}
              </button>
              <div className="flex justify-between items-center mt-2 text-[#767676]">
                <p>Country:</p>
                <p>{e.contry}</p>
              </div>
              <div className="flex justify-between items-center mt-2 text-[#767676]">
                <p>City:</p>
                <p>{e.city}</p>
              </div>
              <div className="flex justify-between items-center mt-2 text-[#767676]">
                <p>Streat:</p>
                <p>{e.streat}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
