import React from "react";
import Button from "./Button";
import { MY_PLANS_DATA } from "../constant/data";
import Header from "./Header";

const PricePlans = () => {
  return (
    <div className="sm:text-center" id="price">
      <Header
        name=" Price plans"
        description={`Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. lorem ipsum`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 w-full gap-4">
        {MY_PLANS_DATA.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-lg shadow transition
            hover:shadow-xl focus:outline-2 focus:outline-offset-2
            lg:w-[422px] w-full mx-auto h-auto"
          >
            {item.id === 2 && (
              <div className="bg-[#FFB400] w-full font-semibold text-center text-balck text-[18px] p-1 mt-[-25px] rounded-b-lg">
                <p>Most Popular</p>
              </div>
            )}
            <h3 className="font-bold text-[24px]">{item.title}</h3>
            <h2 className="font-extrabold text-[32px] pb-2 py-2">
              ${item.price}.00{" "}
              <span className="font-extralight text-[24px]">/hour</span>
            </h2>
            <p className="mb-3 text-gray-600 text-start">{item.description}</p>

            {item.OurServices.map((e, i) => {
              let showCheck = false;
              if (item.id === 1) {
                showCheck = i === 0 || i === 1;
              } else if (item.id === 2) {
                showCheck = i === 0 || i === 1 || i === 2 || i === 3;
              } else if (item.id === 3) {
                showCheck = i >= 0 && i <= 8;
              }

              return (
                <p key={i} className="flex items-center gap-3 mt-1 pb-2 py-2">
                  {" "}
                  {/* reduced mt */}
                  <img
                    src={
                      showCheck
                        ? "/assets/images/Check.png"
                        : "/assets/images/Close.png"
                    }
                    alt={showCheck ? "check" : "close"}
                  />
                  {e}
                </p>
              );
            })}

            <Button name={"Order now"} variant />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricePlans;
