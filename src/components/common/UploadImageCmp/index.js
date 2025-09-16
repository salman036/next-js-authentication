import { BORDER_COLOR } from "@/lib/Constants";
import Image from "next/image";
import React from "react";

const UploadImageCmp = () => {
  return (
    <div className="flex items-center justify-center w-full">
      <label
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
            <span className="font-semibold">Click to upload</span>
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            SVG, PNG, JPG or GIF (MAX. 800x400px)
          </p>
        </div>
        <input id="dropzone-file" type="file" className="hidden" />
      </label>
    </div>
  );
};

export default UploadImageCmp;
