
import React from "react";
import CompanyProfileHeader from "./CompanyProfileHeader";
import { BORDER_COLOR, LIGHT_BORDER_COLOR } from "@/lib/Constants";
import SectionLeftTitle from "./SectionLeftTitle";
import GenericInput from "../common/GenericInput";
import Image from "next/image";
import PhoneInputCmp from "../common/PhoneInput";
import URLLinkeInput from "../common/URLLinkeInput";
import ProfileSetupSubmitBtn from "./ProfileSetupSubmitBtn";
import UploadImageCmp from "../common/UploadImageCmp";

const CompanyProfile = () => {
  return (
    <div className="bg-[#fff]">
      <CompanyProfileHeader />
      <div className={`bg-[${BORDER_COLOR}] border mt-[20px] mb-[26px]`}></div>
      <div className="grid grid-cols-12">
        <div className="col-span-4">
          <SectionLeftTitle
            title={"Public profile"}
            paragraph={"This will be displayed on your profile."}
          />
        </div>
        <div className="col-span-8">
          <div className="w-[512px]">
            <div>
              <GenericInput placeholder={"Enter Company Name"} />
            </div>
            <div className="mt-[13px]">
              <GenericInput placeholder={"Public profile URL"} />
            </div>
            <div className="mt-[13px]">
              <GenericInput placeholder={"Enter slogan or tagline here"} />
            </div>
          </div>
        </div>
      </div>
      <div className={`bg-[${BORDER_COLOR}] border mt-[20px] mb-[26px]`}></div>

      <div className="grid grid-cols-12">
        <div className="col-span-4">
          <SectionLeftTitle
            title={"Company logo"}
            paragraph={"Upload your company logo."}
          />
        </div>
        <div className="col-span-8">
          <div className="grid grid-cols-12">
            <div className="col-span-2">
              <div
                className={`h-[100px] w-[100px] bg-[${LIGHT_BORDER_COLOR}] rounded-[50%]`}
              ></div>
            </div>

            <div className="col-span-10">
              <div className="flex items-center justify-center w-[365px]">
                <UploadImageCmp />
                {/* <label
                  htmlFor="dropzone-file"
                  className={`flex flex-col items-center justify-center w-full h-[124px] border-1 border-[${BORDER_COLOR}] border rounded-lg cursor-pointe`}
                >
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <div className="relative h-[40px] w-[40px] mb-2">
                      <Image
                        src={"/images/uploadImageIcon.svg"}
                        fill
                        alt="moto trade x upload image"
                      />
                    </div>

                    <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">Click to upload</span> or
                      drag and drop
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      SVG, PNG, JPG or GIF (MAX. 800x400px)
                    </p>
                  </div>
                  <input id="dropzone-file" type="file" className="hidden" />
                </label> */}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`bg-[${BORDER_COLOR}] border mt-[20px] mb-[26px]`}></div>

      <div className="grid grid-cols-12">
        <div className="col-span-4">
          <SectionLeftTitle
            title={"Contact detail"}
            paragraph={"This will be displayed on your profile."}
          />
        </div>
        <div className="col-span-8">
          <div className="w-[512px]">
            <GenericInput placeholder={"Contact name (POC)"} />
          </div>
          <div className="mt-[13px] w-[512px]">
            <PhoneInputCmp />
          </div>
        </div>
      </div>

      <div className={`bg-[${BORDER_COLOR}] border mt-[20px] mb-[26px]`}></div>
      <div className="grid grid-cols-12">
        <div className="col-span-4">
          <SectionLeftTitle
            title={"Company location"}
            paragraph={
              "Address detail will be displayed on \n your website and profile."
            }
          />
        </div>
        <div className="col-span-8">
          <div className="w-[512px]">
            <GenericInput placeholder={"Street address"} />
            <div className="mt-[13px]">
              <GenericInput placeholder={"City"} />
            </div>
            <div className="grid grid-cols-12 mt-[13px] gap-3">
              <div className="col-span-6">
                <GenericInput placeholder={"State"} />
              </div>
              <div className="col-span-6">
                <GenericInput placeholder={"Postal code"} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`bg-[${BORDER_COLOR}] border mt-[20px] mb-[26px]`}></div>
      <div className="grid grid-cols-12">
        <div className="col-span-4">
          <SectionLeftTitle
            title={"Social profile links"}
            paragraph={"This will be displayed on your profile."}
          />
        </div>

        <div className="col-span-8">
          <div className="w-[512px]">
            <URLLinkeInput title={"twitter.com/"} />
            <div className="mt-[13px]">
              <URLLinkeInput title={"facebook.com/"} />
            </div>
            <div className="mt-[13px]">
              <URLLinkeInput title={"instagram.com/"} />
            </div>
          </div>
        </div>
      </div>
      <div className={`bg-[${BORDER_COLOR}] border mt-[20px] mb-[26px]`}></div>
      <div className="flex justify-end mb-[121px]">
        <div className="w-[147px] bg-black overflow-hidden rounded-[6px]">
          <ProfileSetupSubmitBtn />
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;
