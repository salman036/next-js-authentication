import Image from "next/image";
import React from "react";

const LoginWithGoogleBtn = () => {
  return (
    <button className="bg-[#F3F4F6] w-100 h-[48px] border border-[#111928] rounded-[6] flex justify-center items-center gap-[10px]">
      <div className="relative h-[27px] w-[27px] overflow-x-hidden">
        <Image src={"/images/googleIcon.svg"} fill alt="Google" />
      </div>
      <div className="text-[#111928]">{"Sign up with Google"}</div>
    </button>
  );
};

export default LoginWithGoogleBtn;
