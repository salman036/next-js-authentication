import Image from 'next/image'
import React from 'react'
import ProfileSetupSignOutBtn from './ProfileSetupSignOutBtn'

const ProfileSetupHeader = () => {
  return (
    <div  className='bg-white pt-[25] pb-[25] shadow-lg shadow-[#0C0C0D0D]'>
        <div className='container'>
            <div className='flex justify-between'>
                <div className='relative w-[182] h-[35]'>
                    <Image src={"/images/motoTradeX.svg"}  fill alt='Profile setup ' />
                </div>
                <ProfileSetupSignOutBtn />
            </div>

        </div>
      
    </div>
  )
}

export default ProfileSetupHeader
