"use client"
import PhoneInput from 'react-phone-input-2'
import 'react-phone-input-2/lib/style.css'

const PhoneInputCmp = () => {
  return (
    <div>
      <PhoneInput
        placeholder='Enter Phone Number'
        country={"us"}
        searchPlaceholder='Search'
        enableAreaCodeStretch={true}
        disableSearchIcon={true}
        countryCodeEditable={false}
        inputClass='w-full h-[50px] text-[#1F2A37] block px-3 py-2 border rounded-[6px] border-[#637381]  focus:outline-none focus:ring-[#637381] focus:border-[#637381]'
        searchClass='w-full h-[50px] text-[#1F2A37] block px-3 py-2 border rounded-[6px] border-[#637381]  focus:outline-none focus:ring-[#637381] focus:border-[#637381]'
        searchStyle='w-full h-[50px] text-[#1F2A37] block px-3 py-2 border rounded-[6px] border-[#637381]  focus:outline-none focus:ring-[#637381] focus:border-[#637381]'
        dropdownClass='w-full h-[200px] text-[#1F2A37] block px-3 py-2 border rounded-[6px] border-[#637381]  focus:outline-none focus:ring-[#637381] focus:border-[#637381]'
      />
    </div>
  );
};

export default PhoneInputCmp;
