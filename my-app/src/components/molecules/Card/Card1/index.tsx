import Image from 'next/image'
import React from 'react'

const Card1 = () => {
    return (
        <div className='text-white border border-1 rounded-2xl p-5 w-[350px] h-full mx-8 w-[539px]'>
            <h1 className='text-4xl font-bold'>Experience</h1>
            <div className='pt-5 flex flex-col gap-2'>
                <div className='flex flex-row gap-2 items-center'>
                    <Image src='/map.png' alt='image-map' width={20} height={20} />
                    <p className='text-lg font-normal'>Sawala Tech</p>
                </div>
                <div className='flex flex-row gap-2 items-center'>
                    <Image src='/date.png' alt='image-map' width={20} height={20} />
                    <p className='text-lg font-normal'>1 Jul - 31 Oct</p>
                </div>
            </div>
            <ul className='pt-5 list-disc list-inside text-lg font-normal leading-7'>
                <li>Design Mobile responsive</li>
                <li>Project Community Apps</li>
                <li>Web Design</li>
            </ul>
        </div>
    )
}

export default Card1