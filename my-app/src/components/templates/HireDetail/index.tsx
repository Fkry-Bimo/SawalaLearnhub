import Image from 'next/image'
import React from 'react'

const HireDetail = () => {
  return (
    <div className='text-white p-10 h-auto'>
      <h1 className='text-6xl font-bold flex justify-center'>Hire Me</h1>
      <p className='text-lg font-normal flex justify-center pt-4'>Tertarik untuk bekerja sama? saya terbuka untuk freelance, kolaborasi, atau proyek desain UI/UX</p>
      <div>
        <h3 className='text-4xl font-bold'>Services</h3>
        <ul className='list-disc text-lg font-normal pl-5 pt-3'>
          <li>UI/UX Design</li>
          <li>Prototyping & Wireframing</li>
          <li>Branding & Typography</li>
        </ul>
        <h3 className='text-4xl font-bold pt-10'>Contact Me</h3>
        <p className='text-lg font-normal pt-4'>
          Jika Anda tertarik untuk bekerja sama atau memiliki pertanyaan, jangan ragu untuk menghubungi saya melalui :
        </p>
        <ul className='pt-2'>
          <div className='flex flex-row'>
          <Image src="/mail.svg" alt="email" width={20} height={20} className='inline-block mr-2'/>
          <li>bimo@gmail.com</li>
          </div>
        </ul>
      </div>
    </div>
  )
}

export default HireDetail