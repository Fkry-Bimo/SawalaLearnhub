import React from 'react'

const ColorStyle = () => {
  return (
    <div className="grid grid-cols-2 gap-10 py-10 mx-13">
      {/* Primary & Text */}
      <div className="flex flex-col gap-10">
        <div>
          <h2 className="text-center font-bold mb-3">Primary</h2>
          <div className="bg-[#2B7FFF] rounded-lg flex items-center justify-center h-7 p-[24px] mb-12">
            <span className="text-white font-bold text-lg">2B7FFF</span>
          </div>
        </div>
        <div>
          <h2 className="text-center font-bold mb-3">Background</h2>
          <div className="bg-white rounded-lg flex items-center justify-center h-14">
            <span className="text-black font-bold text-lg">000000</span>
          </div>
        </div>
      </div>
      {/* Text & Status */}
      <div className="flex flex-col gap-10">
        <div>
          <h2 className="text-center font-bold mb-3">Text</h2>
          <div className="rounded-lg overflow-hidden">
            <div className="bg-black flex items-center justify-center h-7 p-[24px]">
              <span className="text-white font-bold text-base">000000</span>
            </div>
            <div className="bg-[#6B7280] flex items-center justify-center h-7 p-[24px]">
              <span className="text-white font-bold text-base">6B7280</span>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-center font-bold mb-3">Status</h2>
          <div className="rounded-lg overflow-hidden">
            <div className="bg-[#FF4B4B] flex items-center justify-center h-7 p-[24px]">
              <span className="text-white font-bold text-base">FF4B4B</span>
            </div>
            <div className="bg-[#FFC62B] flex items-center justify-center h-7 p-[24px]">
              <span className="text-white font-bold text-base">FFC62B</span>
            </div>
            <div className="bg-[#25D366] flex items-center justify-center h-7 p-[24px]">
              <span className="text-white font-bold text-base">25D366</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ColorStyle