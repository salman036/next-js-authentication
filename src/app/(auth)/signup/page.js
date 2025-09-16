import AuthInput from "@/components/common/AuthInput";
import LoginWithGoogleBtn from "@/components/common/LoginWithGoogleBtn";
import PhoneInputCmp from "@/components/common/PhoneInput";
import SubmitButon from "@/components/common/SubmitButton";

import React from "react";

const SignUp = () => {
  return (
    <div className="flex min-h-screen">
      <div className="w-100 flex items-center justify-center">
        <div className="w-100 max-w-md">
          <h2 className="text-3xl text-[#374151] font-bold">
            Create an account
          </h2>
          <h3 className="text-[#6B7280] font-semibold">
            Already have an account?{" "}
            <a href="/signin" className="underline text-[#374151]">
              Sign in
            </a>{" "}
          </h3>
          <form className="space-y-4 mt-[46px]">
            <div>
              <AuthInput
                type="email"
                id="email"
                placeholder="Enter your email address"
              />
            </div>
            <div>
              <AuthInput type="email" id="email" placeholder="Enter name" />
            </div>
            <PhoneInputCmp />
            <div>
              <AuthInput type="email" id="email" placeholder="Enter Password" />
            </div>
            <div className="mt-[23px]">
              <AuthInput
                type="password"
                id="password"
                placeholder="Enter your password"
              />
            </div>

            <div>
              <SubmitButon type="submit" title={"Continue"} />
            </div>
            <div className="mt-[10px] text-[13px] text-center text-[#4B465C]">
              OR
            </div>
            <LoginWithGoogleBtn />

            <div className="text-center relative text-[#6B7280] font-semibold">
              By signing up you agree to the{" "}
              <a className="text-[#374151] underline" href="#">
                Terms of Services and Privacy Policy.
              </a>
            </div>
            
          </form>
        </div>
      </div>
     
    </div>
  );
};

export default SignUp;
