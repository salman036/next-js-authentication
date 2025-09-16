import { TEXT_COLOR_DARK, TEXT_COLOR_PRIMARY } from "@/lib/Constants";
import React from "react";
import BorderLine from "../common/BorderLine";
import UploadImageCmp from "../common/UploadImageCmp";
import CheckoutOrderSummary from "./CheckoutOrderSummary";

const CheckoutPage = () => {
  return (
    <div className="mb-20 h-min-screen">
      <h1 className={`text-[${TEXT_COLOR_PRIMARY}] text-[22px] font-semibold`}>
        Checkout{" "}
      </h1>
      <div className="grid grid-cols-12 mt-[30px] gap-[39px]">
        <div className="col-span-8 ">
          <div className="shadow-[0_1px_2px_1px_rgba(0,0,0,0.3)] p-[20px]  rounded-[6px]">
            <h2
              className={`text-[18px] font-semibold text-[${TEXT_COLOR_PRIMARY}]`}
            >
              Payment Method
            </h2>
            <div className="mt-[19px] mb-[21px]">
              <BorderLine />
            </div>
            <h3
            style={{color: TEXT_COLOR_DARK}}
              className={` text-[18px] font-semibold`}
            >
              For verification purposes, kindly upload transaction slip:
            </h3>
            <div className="mt-[13px] w-[382px]">
              <UploadImageCmp />
            </div>
          </div>
        </div>
        <div className="col-span-4">
          <CheckoutOrderSummary />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
