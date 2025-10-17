import Navbar from '@/components/molecules/navbar'
import HireDetail from '@/components/templates/HireDetail'
import React from 'react'

const HireMe = () => {
  return (
    <div className='text-whitebg-gradient-to-br from-[#303030] via-[#1A1A1A] to-[#454545] p-10 text-white h-auto'>
      <Navbar menuItems={[
        { label: "Home", href: "/" },
        { label: "My Project", href: "/" },
        { label: "Contact", href: "/" }
      ]} />
      <HireDetail/>
    </div>
  )
}

export default HireMe