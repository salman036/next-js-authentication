import Image from 'next/image'
import React from 'react'

const TestimonalUserCard = ({item}) => {
  return (
    <div>
        <div className='flex gap-5'>
            <div className='relative h-[63] w-[63] rounded-full overflow-x-hidden'>
                <Image src={"/images/userAvatar.png"} alt='Moto Trade user' fill />
            </div>
            <div>
                <h2 className='text-[22px] text-[#C4C7CC]'>{item.name}</h2>
                <p className='text-[16px] text-[#fff] font-normal'>{item.role}</p>
               
            </div>
        </div>
    </div>
  )
}

export default TestimonalUserCard
