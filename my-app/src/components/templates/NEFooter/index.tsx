import React from 'react'
import Image from "next/image"
import { Button } from '@/components/ui/button'

const NEFooter = () => {
    return (
        <div className='border border-[#007F9F] border-1 rounded-2xl py-10 px-10'>
            <h2 className='text-[#007F9F] text-4xl font-bold flex align-center justify-center px-10'>
                Interested in Collaborating with me?
            </h2>
            <div className='flex justify-center gap-6'>
                <div className='flex justify-center pt-6'>
                    <a href="HireMe"><Button className='rounded-sm text-white bg-[#007F9F] font-semibold text-xl hover:text-black hover:bg-gray-200 w-[205px] cursor-pointer'>Hire Me</Button></a>
                </div>
                <div className='flex justify-center pt-6'>
                    <Button className='border border-[#007F9F] border-1 rounded-sm bg-transparent text-[#007F9F] font-semibold text-xl w-[205px] hover:bg-white hover:text-white hover:bg-[#007F9F] cursor-pointer'>Download CV</Button>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-6 items-center pt-5 px-10 text-[#007F9F] align-center border-t border-[#007F9F] mt-6">
                <div className='flex flex-col text-center'>
                    <p className='pb-4'>bimo@gmail.com</p>
                    <p>+62 1234-5678-9012</p>
                </div>
                <div className="text-center text-[#007F9F]">
                    <div className="flex flex-row justify-center gap-4 pb-4">
                        <a href="https://www.instagram.com/bimo.rbxm/" target="_blank" rel="noopener noreferrer">
                            <Image src='Nusantara/Icon/ig.svg' alt='instagram' width={24} height={24} />
                        </a>
                        <Image src='Nusantara/Icon/behance.svg' alt='instagram' width={24} height={24} />
                        <Image src='Nusantara/Icon/linkedin.svg' alt='instagram' width={24} height={24} />
                    </div>
                    <p className="text-sm">© 2025 Bimo, All rights reserved</p>
                </div>
                <div className='flex items-center justify-end'>
                    <div className='text-center text-[#007F9F] space-y-2 w-40'>
                        <p className='hover:text-gray-600 cursor-pointer transition'>Home</p>
                        <p className='hover:text-gray-600 cursor-pointer transition'>My Project</p>
                        <p className='hover:text-gray-600 cursor-pointer transition'>Contact</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NEFooter