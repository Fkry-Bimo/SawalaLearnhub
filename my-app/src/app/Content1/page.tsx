import Navbar from '@/components/molecules/navbar'
import VisualDesignSL from '@/components/molecules/VisualDesignSL'
import DetailProjekHeader from '@/components/templates/DetailProjekHeader'
import React from 'react'

const Content1 = () => {
  return (
    <div className="text-white bg-gradient-to-br from-[#303030] via-[#1A1A1A] to-[#454545] p-10 text-white h-auto">
      <Navbar menuItems={[
        { label: "Home", href: "/" },
        { label: "My Project", href: "/" },
        { label: "Contact", href: "/" }
      ]} />
      <div className="flex-col flex gap-8">
        <DetailProjekHeader />
      </div>
    </div>
  )
}

export default Content1