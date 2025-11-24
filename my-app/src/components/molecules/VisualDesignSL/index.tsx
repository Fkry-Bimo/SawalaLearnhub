import Image from 'next/image'
import React from 'react'

const VisualDesignSL = () => {
    return (
        <div className='flex flex-col gap-7'>
            <div className='justify-center flex items-center'>
                <h1 className='text-4xl font-bold'>UI Visual Design</h1>
            </div>
            <Image src="/Sawala/maskGroup.png" alt="Mask Group" width={1200} height={800} className='w-full h-auto'/>
        </div>
    )
}

export default VisualDesignSL