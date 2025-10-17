import React from 'react'
import Image from 'next/image'

const DesignProcess = () => {
    return (
        <div className='border border-1 rounded-2xl p-5 h-fit mx-8 flex flex-col gap-10 text-white'>
            <h1 className='text-3xl font-bold'>Design Process</h1>
            <div className='flex flex-row gap-20 gap-37 items-center justify-center'>
            <div className='flex flex-col items-center gap-3'>
                <Image src='/brain.svg' alt='image-icon' width={58} height={58} />
                <p className='text-base font-semibold'>Understand</p>
            </div>
            <div className='flex flex-col items-center gap-3'>
                <Image src='/file_search.svg' alt='image-icon' width={58} height={58} />
                <p className='text-base font-semibold'>Research</p>
            </div>
            <div className='flex flex-col items-center gap-3'>
                <Image src='/pencil.svg' alt='image-icon' width={58} height={58} />
                <p className='text-base font-semibold'>Design</p>
            </div>
            <div className='flex flex-col items-center gap-3'>
                <Image src='/carbon_flow.svg' alt='image-icon' width={58} height={58} />
                <p className='text-base font-semibold'>Prototype</p>
            </div>
            <div className='flex flex-col items-center gap-3'>
                <Image src='/test.svg' alt='image-icon' width={58} height={58} />
                <p className='text-base font-semibold'>Test</p>
            </div>
            </div>
        </div>
    )
}

export default DesignProcess