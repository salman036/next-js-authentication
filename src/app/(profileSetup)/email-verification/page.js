"use client"
import VerificationEmailBtn from "@/components/common/VerificationEmailBtn";
import { TEXT_COLOR_PRIMARY, TEXT_GARY_COLOR } from "@/lib/Constants";
import Image from "next/image";


const EmailVerification = () => {
  return (
    <div style={{ height: "calc(100vh - 160px)" }} className="">
      <div className=" flex justify-center items-center  h-full">
        <div className="flex flex-col justify-center items-center">
            <div className="w-[121px] h-[121px] bg-[#F0EFEF] rounded-[50%] relative flex justify-center items-center">
                <Image src={"/images/verificationLogo.svg"} height={100} width={100} alt="verification-logo" />
            </div>
            <h1 className={`text-center mt-[23px] text-[30px] text-[${TEXT_COLOR_PRIMARY}] font-bold`}>Verify your email to proceed</h1>
            <h2 className={`text-[${TEXT_GARY_COLOR}] mt-[12px] font-medium text-[16px]`}>{"You’re almost there! We sent an email to"}</h2>
            <h2 className={`text-[${TEXT_COLOR_PRIMARY}] font-bold mt-[2px] text-[16px]`}>email@example.com</h2>
            <h2 className={`text-[${TEXT_GARY_COLOR}] mt-[21px]`}>{"Just click on the link in that email to complete your signup. If you don’t"}</h2>
            <h2 className={`text-[${TEXT_GARY_COLOR}] text-[16px]`}>see it, you may need to <span className={`text-[${TEXT_COLOR_PRIMARY}] font-bold`}>check your spam</span>  folder.</h2>
            <h2 className={`mt-[21px] text-[${TEXT_GARY_COLOR}] text-[16px]`}>{"Still can’t find the email? No problem."}</h2>
            <VerificationEmailBtn />
            {/* <button className="bg-[#1B75BB] w-[457px] mt-[23px] h-[50px] rounded-[6px] cursor-pointer text-[16px] text-[#fff]">{"Resend Verification Email"}</button> */}
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
