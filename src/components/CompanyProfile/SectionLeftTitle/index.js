import { TEXT_COLOR_PRIMARY, TEXT_GARY_COLOR } from '@/lib/Constants'
import React from 'react'

const SectionLeftTitle = ({title, paragraph}) => {
  return (
    <div>
      <h2 className={`text-[${TEXT_COLOR_PRIMARY}] text-[16px] font-semibold leading-[24px]`}>{title}</h2>
      <p className={`text-[14px] text-[${TEXT_GARY_COLOR}]`}>{paragraph}</p>
    </div>
  )
}

export default SectionLeftTitle
