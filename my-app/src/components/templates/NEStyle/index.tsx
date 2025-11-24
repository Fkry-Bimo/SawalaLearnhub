import React from 'react'

const NEStyle = () => {
  return (
    <div className="border border-[#007F9F] rounded-xl p-8 mt-6">
      {/* Title */}
      <h2 className="inline-block border border-[#007F9F] text-[#007F9F] font-semibold text-xl px-4 py-1 rounded-full mb-8">
        Color and Typography
      </h2>

      {/* Typography Section */}
      <div className="flex flex-wrap items-start gap-6 mb-10">
        <div className="flex flex-col items-start">
          <h1 className="text-[64px] font-bold text-[#007F9F] leading-none">Aa</h1>
          <p className="text-lg font-semibold text-[#007F9F]">Poppins</p>
        </div>

        <div className="flex-1 max-w-2xl">
          <h3 className="text-lg font-semibold text-[#007F9F] mb-1">Example</h3>
          <p className="text-[#0F172A] leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Non feugiat vitae interdum nullam. Ultrices turpis 
            placerat id maecenas turpis sapien. Vitae libero facilisis purus odio ornare arcu etiam 
            ipsum maecenas. Odio cras amet diam tristique.
          </p>
        </div>
      </div>

      {/* Color Palette */}
      <div className="flex flex-row gap-6">
        {/* Color 1 */}
        <div className="bg-[#007F9F] w-full h-[80px] rounded-md flex items-center justify-center text-white font-semibold">
          #007F9F
        </div>

        {/* Color 2 */}
        <div className="bg-[#D9F5FD] w-full h-[80px] rounded-md flex items-center justify-center text-[#007F9F] font-semibold">
          #007F9F
        </div>

        {/* Color 3 */}
        <div className="bg-[#000000] w-full h-[80px] rounded-md flex items-center justify-center text-white font-semibold">
          #007F9F
        </div>

        {/* Color 4 */}
        <div className="bg-white w-full h-[80px] rounded-md flex items-center justify-center text-[#007F9F] font-semibold shadow-md">
          #007F9F
        </div>
      </div>
    </div>
  )
}

export default NEStyle