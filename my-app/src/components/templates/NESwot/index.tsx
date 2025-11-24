import React from 'react'
import NESwotList from '@/components/molecules/NESwotList'

const NESwot = () => {
  return (
    <div className='text-[#007F9F] rounded-xl border border-1 border-[#007F9F] text-white py-10 my-8 px-8 gap-10 flex flex-col'>
      <h1 className='text-4xl font-bold flex justify-center text-[#007F9F]'>SWOT Analysis</h1>
      <NESwotList
        data={[
          { title: "Strengths", items: ["Isi strengths 1", "Isi strengths 2"] },
          { title: "Weakness", items: ["Isi weakness 1", "Isi weakness 2"] },
          { title: "Opportunities", items: ["Isi opportunities 1", "Isi opportunities 2"] },
          { title: "Threats", items: ["Isi threats 1", "Isi threats 2"] }
        ]}
      />
    </div>
  )
}

export default NESwot