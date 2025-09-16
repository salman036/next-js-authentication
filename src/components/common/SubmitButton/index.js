import React from 'react'

const SubmitButon = ({title, ...props}) => {
  return (
    
    <button className='bg-[#374151] w-full h-[50] rounded-[6px] cursor-pointer' {...props}>{title}</button>
  )
}

export default SubmitButon
