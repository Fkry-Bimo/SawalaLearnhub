import DesignProcessNE from '@/components/molecules/DesignProcessNE'
import Navbar from '@/components/molecules/navbar'
import NEFooter from '@/components/templates/NEFooter'
import NEStyle from '@/components/templates/NEStyle'
import NESwot from '@/components/templates/NESwot'
import { GlobeLock } from 'lucide-react'
import Image from 'next/image'
import React from 'react'


const NusantaraEstate = () => {
  return (
    <div className='mx-13 mb-13 rounded-xl'>
      <Navbar menuItems={[
        { label: "Home", href: "/" },
        { label: "My Project", href: "/" },
        { label: "Contact", href: "/" }
      ]} />
      <div className='bg-[#005A70] p-8 rounded-xl'>
        <div className='text-white flex flex-row gap-150'>
          <div className='flex flex-row gap-3 pt-5 items-center'>
            <Image src='Nusantara/NElogo.svg' alt='Logo-Sawala-Learnhub' width={33} height={33} />
            <p className='text-3xl font-bold'>Nusantara Estates</p>
          </div>
          <div className='flex flex-row gap-3 pt-5'>
            <p className='text-2xl font-normal'>Tools Used :</p>
            <Image src='/figma.svg' alt='Image-Figma' width={33.33} height={50} />
          </div>
        </div>
        <div className=' text-white flex flex-row gap-58'>
          <div className='text-white pt-5 flex flex-col'>
            <h1 className='text-4xl font-bold'>Community Apps</h1>
            <p className='w-[60%]'>A modern learning hub for managing assignments, tracking progress, and enhancing collaboration.</p>
          </div>
          <div className='text-white pt-5 flex flex-col gap-3'>
            <p className='text-2xl font-normal'>Duration :</p>
            <p className='text-xl font-normal'>6 Aug - 22 Aug</p>
          </div>
        </div>
      </div>
      <div className='border border-1 border-[#005A70] rounded-xl p-10 my-10'>
        {/* Showcase Project */}
        <div className='flex flex-row justify-between gap-10'>
          <div>
            <h2 className='text-[#005A70] text-3xl mt-10 font-bold'>Product Overview</h2>
            <p className=''>Sawala LearnHub is a digital platform designed to support internship programs (PKL). The app helps students, mentors, and employees to manage tasks, share learning resources, and document internship progress in one centralized place.</p>
          </div>
          <Image src='Nusantara/mockup1.svg' alt='Image-Nusantara' width={900} height={500} className='mt-10' />
        </div>
        {/* Showcase 2 */}
        <div className='flex flex-row justify-between gap-10 mt-4' >
          <Image src='Nusantara/image9.svg' alt='Image-Nusantara' width={576} height={364} className='mt-10' />
          <div>
            <h2 className='text-[#005A70] text-3xl mt-10 font-bold'>Product Overview</h2>
            <p className=''>Sawala LearnHub is a digital platform designed to support internship programs (PKL). The app helps students, mentors, and employees to manage tasks, share learning resources, and document internship progress in one centralized place.</p>
          </div>
        </div>
      </div>
      <div className=''>
        <DesignProcessNE />
      </div>
      {/* Showcase 3 */}
      <div className='flex flex-row'>
        <div>
          <h2 className='text-[#005A70] text-3xl mt-10 font-bold'>Need</h2>
          <p>Sawala LearnHub is a digital platform designed to support internship programs (PKL). The app helps students, mentors, and employees to manage tasks, share learning resources, and document internship progress in one centralized place.</p>
        </div>
        <Image src='Nusantara/mockup1.svg' alt='Image-Nusantara' width={900} height={500} className='mt-10' />
        <div>
          <h2 className='text-[#005A70] text-3xl mt-10 font-bold'>Goal</h2>
          <p>Sawala LearnHub is a digital platform designed to support internship programs (PKL). The app helps students, mentors, and employees to manage tasks, share learning resources, and document internship progress in one centralized place.</p>
        </div>
      </div>
      <div className='mt-10'>
        <NEStyle/>
      </div>
      {/* UI Visual */}
      <div className='flex gap-8 flex-col'>
        <h2 className='border border-[#005A70] border-1 rounded-full px-8 py-2 bg-white text-[#005A70] text-3xl mt-10 font-bold w-fit'>UI Visual Design</h2>
        <Image src='/Nusantara/landing.png' alt='Ui' width={900} height={500} className='w-full h-auto'/>
      </div>
      <NESwot/>
      <NEFooter/>
    </div>
  )
}

export default NusantaraEstate
