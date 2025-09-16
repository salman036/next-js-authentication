import { BORDER_COLOR, TEXT_COLOR_PRIMARY } from "@/lib/Constants";
import React from "react";

const URLLinkeInput = ({title}) => {
  return (
    <div className={`grid grid-cols-12 border-1 border-[${BORDER_COLOR}] rounded-[6px] h-[48px]`}>
      <div className="col-span-4 flex items-center pl-[20px] border-r-1">
        <div className={`text-[${TEXT_COLOR_PRIMARY}] font-semibold`}>{title}</div>
      </div>
      <div className="col-span-8 pl-[20px] pr-[20px]">
        <input
          className={`text-[${TEXT_COLOR_PRIMARY}] w-full outline-none h-[48px]`}
          placeholder="username"
        />
      </div>
    </div>
  );
};

export default URLLinkeInput;
