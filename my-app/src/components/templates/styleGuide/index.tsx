import ColorStyle from '@/components/molecules/ColorStyle'
import TypographyCard from '@/components/molecules/TypographyCard'
import React from 'react'

const StyleSection = () => {
    return (
        <div className='text-white rounded-xl border border-1 border-white text-white py-10 my-8 px-8 gap-10 flex flex-col'>
            <h1 className='text-4xl font-bold flex justify-center'>Style Guide</h1>
            <h2 className='text-3xl font-bold'>Typography</h2>
            <div className='pt-5 flex flex-row justify-center items-center gap-15'>
                <p className='text-7xl font-bold'>Aa</p>
                <p className='text-4xl font-bold'>Figtree</p>
            </div>
            <div className='pt-10 flex flex-row justify-center items-center gap-10'>
                <TypographyCard/>
                <TypographyCard/>
                <TypographyCard/>
            </div>
            <h2 className='text-3xl font-bold pt-10'>Color</h2>
            <ColorStyle/>
        </div>
    )
}

export default StyleSection