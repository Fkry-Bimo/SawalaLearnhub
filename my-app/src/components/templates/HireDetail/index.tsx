import React from 'react'

const HireDetail = () => {
  return (
    <section id="hire" className="py-14 flex justify-center">
  <div className="w-[90%] max-w-[900px] bg-gradient-to-br from-[#2b2b2b] to-[#121212] rounded-xl p-10 text-center text-white">

    <h2 className="text-3xl font-semibold mb-2">Hire me</h2>
    <p className="text-sm max-w-[500px] mx-auto opacity-80 mb-10">
      Tertarik untuk bekerja sama? saya terbuka untuk freelance, kolaborasi, atau proyek desain UI/UX
    </p>

    {/* Services */}
    <div className="mb-10">
      <h3 className="text-xl font-semibold mb-6">Services</h3>

      <div className="grid grid-cols-3 gap-10">
        <div className="flex flex-col items-center gap-2">
          <div className="icon w-8 h-8 bg-white/10 rounded-md"></div>
          <p className="text-sm">Mobile App UI/UX</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="icon w-8 h-8 bg-white/10 rounded-md"></div>
          <p className="text-sm">Wireframing</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="icon w-8 h-8 bg-white/10 rounded-md"></div>
          <p className="text-sm">UX Audit</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="icon w-8 h-8 bg-white/10 rounded-md"></div>
          <p className="text-sm">Design Collaboration</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="icon w-8 h-8 bg-white/10 rounded-md"></div>
          <p className="text-sm">Website Redesign</p>
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="icon w-8 h-8 bg-white/10 rounded-md"></div>
          <p className="text-sm">Branding & Visual Identity</p>
        </div>
      </div>
    </div>

    {/* Contacts */}
    <div>
      <h3 className="text-xl font-semibold mb-3">Contacts</h3>
      <p className="text-sm opacity-90">bimo@gmail.com</p>
      <p className="text-sm opacity-90">+62 987 6543 1234</p>
    </div>

  </div>
</section>
  )
}

export default HireDetail