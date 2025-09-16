import React from 'react'

const AuthInput = ({...props}) => {
  return (
    <div>
      <input {...props}  className=" h-[50px] text-[#1F2A37] block w-full px-3 py-2 border rounded-[6px] border-[#637381]  focus:outline-none focus:ring-[#637381] focus:border-[#637381]" />
    </div>
  )
}

export default AuthInput
