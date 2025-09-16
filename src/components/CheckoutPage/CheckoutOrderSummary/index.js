import BorderLine from "@/components/common/BorderLine";
import {
  LIGHT_GRAY_BLUE,
  TEXT_COLOR_PRIMARY,
  TEXT_COlOR_TEAL,
  TEXT_GARY_COLOR,
} from "@/lib/Constants";
import Image from "next/image";
import React from "react";

const CheckoutOrderSummary = () => {
  return (
    <div
      style={{ background: LIGHT_GRAY_BLUE }}
      className={`pl-[28px] pr-[28px] pt-[33px] pb-[36px] `}
    >
      <h3 className={`text-[${TEXT_COLOR_PRIMARY}] text-[24px] font-semibold`}>
        Order summary
      </h3>
      <div className="flex justify-between mt-[11px]">
        <h3 className={`text-[${TEXT_GARY_COLOR}] font-semibold`}>1 item</h3>
        <button
          className={`underline text-[${TEXT_COLOR_PRIMARY}] text-[16px] font-semibold`}
        >
          Edit Order
        </button>
      </div>
      <div className="mt-[21px] mb-[20px]">
        <BorderLine />
      </div>
      <div className="flex justify-between">
        <h3
          className={`text-[${TEXT_COLOR_PRIMARY}] text-[18px] font-semibold`}
        >
          Subtotal
        </h3>
        <h3
          className={`text-[${TEXT_COLOR_PRIMARY}] text-[18px] font-semibold`}
        >
          Rs. 8388
        </h3>
      </div>
      <div className="flex justify-between mt-[14px]">
        <h3
          className={`text-[${TEXT_COLOR_PRIMARY}] text-[18px] font-semibold`}
        >
          Taxes & Fees
        </h3>
        <h3
          className={`text-[${TEXT_COLOR_PRIMARY}] text-[18px] font-semibold`}
        >
          Rs. 0
        </h3>
      </div>
      <div className="mt-[27px] mb-[23px]">
        <BorderLine />
      </div>
      <div className="flex justify-between">
        <div className="flex  gap-1 justify-end">
          <h3
            className={`text-[${TEXT_COLOR_PRIMARY}] font-semibold text-[24px]`}
          >
            Total{" "}
          </h3>
          <span className={`text-[${TEXT_COLOR_PRIMARY}] text-[18px] mt-[5px]`}>
            {"(PKR)"}
          </span>
        </div>
        <div className={`text-[${TEXT_COlOR_TEAL}] text-[24px] font-semibold`}>
          Rs. 8388
        </div>
      </div>
      <div className="mt-[28px] flex justify-center items-center gap-[8px]">
        <div className="h-[18px] w-[18px] relative">
          <Image src={"/images/stearing.svg"} fill alt="Order summary image" />
        </div>
        <p className={`text-[14px] text-[${TEXT_COLOR_PRIMARY}] font-regular`}>{"Nice! You saved $10.00 on your order."}</p>
      </div>
    </div>
  );
};

export default CheckoutOrderSummary;
