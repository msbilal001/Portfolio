import React from "react";

const Header = ({ name, description }) => {
  return (
    <div className="mb-5">
        <h2 className="lg:text-[42px] text-[30px] font-bold m-auto text-center"> {name}</h2>
        <p className="lg:w-[600px] w-full flex m-auto justify-center text-center py-2 text-gray-700 text-[18px]">
          {description}
        </p>
    </div>
  );
};

export default Header;
