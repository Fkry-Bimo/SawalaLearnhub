import Image from 'next/image'
import React from 'react'

const DesignProcessNE = () => {
    return (
        <div className='border border-[#005A70] border-1 rounded-2xl h-fit flex flex-col gap-10 text-[#005A70]'>
            <h1 className='text-3xl font-bold px-5 pt-5'>Design Process</h1>
            <div className='flex flex-row pb-5 gap-37 items-center justify-center'>
                <div className='flex flex-col items-center gap-3'>
                    <Image src='Nusantara/Icon/brain.svg' alt='image-icon' width={58} height={58} />
                    <p className='text-base font-semibold'>Understand</p>
                </div>
                <div className='flex flex-col items-center gap-3'>
                    <Image src='Nusantara/Icon/file-search.svg' alt='image-icon' width={58} height={58} />
                    <p className='text-base font-semibold'>Research</p>
                </div>
                <div className='flex flex-col items-center gap-3'>
                    <Image src='Nusantara/Icon/edit.svg' alt='image-icon' width={58} height={58} />
                    <p className='text-base font-semibold'>Design</p>
                </div>
                <div className='flex flex-col items-center gap-3'>
                    <Image src='Nusantara/Icon/flow.svg' alt='image-icon' width={58} height={58} />
                    <p className='text-base font-semibold'>Prototype</p>
                </div>
                <div className='flex flex-col items-center gap-3'>
                    <Image src='Nusantara/Icon/icon1.svg' alt='image-icon' width={58} height={58} />
                    <p className='text-base font-semibold'>Test</p>
                </div>
            </div>
        </div>
    )
}

export default DesignProcessNE