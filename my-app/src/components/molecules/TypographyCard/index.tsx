import React from 'react'
import Image from 'next/image'



interface TypographyCardProps {
  weight?: string;
}

const TypographyCard: React.FC<TypographyCardProps> = ({ weight = 'Bold' }) => {
  return (
    <div className='border border-white rounded-2xl flex items-center gap-6 px-6 py-4 w-[320px] bg-transparent'>
      <div className='bg-[#444] rounded-lg flex items-center justify-center w-14 h-14'>
        <span className='text-white text-2xl font-bold'>Aa</span>
      </div>
      <div className='flex flex-col'>
        <span className='text-white text-lg'>Figtree</span>
        <span className='text-white font-bold text-lg mt-1'>{weight}</span>
      </div>
    </div>
  );
}

export default TypographyCard