import ProfileSetupFooter from "@/components/ProfileSetupFooter";
import ProfileSetupHeader from "@/components/ProfileSetupHeader";
import React from "react";

const ProfileSetupLayout = ({ children }) => {
  return (
    <div className="bg-white h-screen">
      <ProfileSetupHeader />
      <div>{children}</div>
      <ProfileSetupFooter />
    </div>
  );
};

export default ProfileSetupLayout;
