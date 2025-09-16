import { BORDER_COLOR, TEXT_COLOR_PRIMARY } from '@/lib/Constants'
import React from 'react'

const GenericInput = ({ ...props}) => {
  return (
    <div>
      <input 
        {...props}
        className={`border w-[100%] h-[48] text-[${TEXT_COLOR_PRIMARY}] pl-[20px] rounded-[6px] border-[${BORDER_COLOR}] focus:border-[${BORDER_COLOR}] focus:outline-none`} />
    </div>
  )
}

export default GenericInput
