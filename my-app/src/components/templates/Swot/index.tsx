import SwotList from '@/components/molecules/SwotList'
import React from 'react'

const Swot = () => {
  return (
    <div className='text-white rounded-xl border border-1 border-white text-white py-10 my-8 px-8 gap-10 flex flex-col'>
        <h1 className='text-4xl font-bold flex justify-center'>SWOT Analysis</h1>
        <div>
            <SwotList
              data={[
                { title: "Strengths", items: ["Isi strengths 1", "Isi strengths 2"] },
                { title: "Weakness", items: ["Isi weakness 1", "Isi weakness 2"] },
                { title: "Opportunities", items: ["Isi opportunities 1", "Isi opportunities 2"] },
                { title: "Threats", items: ["Isi threats 1", "Isi threats 2"] }
              ]}
            />
        </div>
    </div>
  )
}

export default Swot