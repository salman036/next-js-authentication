"use client";
import { useRouter } from "next/navigation";

const VerificationEmailBtn = ({ onClick }) => {
  const { replace } = useRouter();
  return (
    <button
      onClick={() => replace("/profile-setup")}
      className="bg-[#1B75BB] w-[457px] mt-[23px] h-[50px] rounded-[6px] cursor-pointer text-[16px] text-[#fff]"
    >
      {"Resend Verification Email"}
    </button>
  );
};

export default VerificationEmailBtn;
