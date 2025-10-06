import React from "react";

const Button = ({ name, onclick, arrow, variant , type }) => {
  return (
    <div>
      <button
      type={type}
        onClick={onclick}
        className={`${
          variant
            ? "py-2 border border-black rounded-full px-8 my-5 bg-transparent hover:bg-orange-500 hover:text-white"
            : "flex items-center text-center justify-center gap-3 w[154px] h-[51px] rounded top-[342px] right-[32px] bottom-[16px] left-[32px] w-[154px] bg-[#FFB400] text-black mt-3"
        }`}
      >
        {name} {arrow && <img src="/assets/images/Arrow.png" alt="" />}
      </button>
    </div>
  );
};

export default Button;
