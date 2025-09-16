import { ALL_RIGHTS_RESERVED, LIGHT_BORDER_COLOR } from "@/lib/Constants";
import React from "react";

const ProfileSetupFooter = () => {
  return (
    <div className={`h-[70px] bg-[${LIGHT_BORDER_COLOR}] flex items-center justify-between`} >
      <div className="container">
        <div className="flex items-center justify-between" >
            <div className="text-[#000]">{ALL_RIGHTS_RESERVED} </div>
            <a href="#" className="text-[#000]">Terms of Service    |    Privacy Policy</a>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetupFooter;
