import { TEXT_COLOR_PRIMARY, TEXT_GARY_COLOR } from '@/lib/Constants'
import React from 'react'

const CompanyProfileHeader = () => {
  return (
    <div>
      <h1 className={`text-[22px] font-semibold text-[${TEXT_COLOR_PRIMARY}]`}>Company profile</h1>
      <p className={`text-[${TEXT_GARY_COLOR}] font-medium text-[14]`}>Update your company photo and details here.</p>
    </div>
  )
}

export default CompanyProfileHeader
