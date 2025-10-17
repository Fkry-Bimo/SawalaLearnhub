import React from 'react'

const Card4 = () => {
    return (
        <div className='border border-1 py-5 rounded-2xl text-white px-4 w-[526px] h-[380px]'>
            <p className='text-4xl font-bold'>Software Skills</p>
            <div className='pt-5'>
                <h4 className='text-2xl font-semibold'>- Figma</h4>
                <ul className='list-disc list-inside text-lg font-normal leading-7 '>
                    <li>Web Design</li>
                    <li>Poster Design</li>
                </ul>
            </div>
            <div className='pt-5'>
                <h4 className='text-2xl font-semibold'>- Alight Motion</h4>
                <ul className='list-disc list-inside text-lg font-normal leading-7 '>
                    <li>Simple Video Editing</li>
                    <li>Poster Design</li>
                </ul>
            </div>
        </div>
    )
}

export default Card4