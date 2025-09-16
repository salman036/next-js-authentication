import CompanyProfile from "@/components/CompanyProfile";
import { LIGHT_BORDER_COLOR } from "@/lib/Constants";


const ProfileSetupPage = () => {
  return (
    <div>
      <div className={`h-[54px] bg-[${LIGHT_BORDER_COLOR}]`}></div>
      <div className="bg-[#fff]">
        <div className="container">
          <div className="pt-[54px]">
            <CompanyProfile />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetupPage;
