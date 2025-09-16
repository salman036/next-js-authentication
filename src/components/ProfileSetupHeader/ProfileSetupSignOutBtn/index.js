"use client"
import { signOut } from "next-auth/react";

const ProfileSetupSignOutBtn = () => {
    const handleLogout = () => {
        signOut();
    }
  return (
    <button onClick={() => handleLogout()} className="bg-[#EAF0FA] rounded-[8] text-[#374151] w-[108px] text-[16] font-semibold cursor-pointer">
      Sign out
    </button>
  );
};

export default ProfileSetupSignOutBtn;
