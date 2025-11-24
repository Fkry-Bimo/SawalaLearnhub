import { Button } from '@/components/ui/button'
import React from 'react'
import Image from 'next/image'

const Footer : React.FC = () => {
    return (
        <div className='border border-1 rounded-2xl py-10 px-10'>
            <h2 className='text-white text-4xl font-bold flex align-center justify-center px-10'>
                Interested in Collaborating with me?
            </h2>
            <div className='flex justify-center gap-6'>
                <div className='flex justify-center pt-6'>
                    <a href="HireMe"><Button className=' rounded-sm bg-white text-black font-semibold text-xl hover:text-black hover:bg-gray-200 w-[205px] cursor-pointer'>Hire Me</Button></a>
                </div>
                <div className='flex justify-center pt-6'>
                    <Button className='border border-1 rounded-sm bg-transparent text-white font-semibold text-xl w-[205px] hover:bg-white hover:text-black cursor-pointer'>Download CV</Button>
                </div>
            </div>
            <div className="grid grid-cols-3 gap-6 items-center pt-5 px-10 text-white align-center border-t border-white mt-6">
                <div className='flex flex-col text-center'>
                    <p className='pb-4'>bimo@gmail.com</p>
                    <p>+62 1234-5678-9012</p>
                </div>
                <div className="text-center">
                    <div className="flex flex-row justify-center gap-4 pb-4">
                        <a href="https://www.instagram.com/bimo.rbxm/" target="_blank" rel="noopener noreferrer">
                            <Image src='/instagram.png' alt='instagram' width={24} height={24} />
                        </a>
                        <a href="https://www.behance.net/bimofiprayoga">
                            <Image src='/behance.png' alt='instagram' width={24} height={24} />
                        </a>
                        <Image src='/linkedIn.png' alt='instagram' width={24} height={24} />
                    </div>
                    <p className="text-sm">© 2025 Bimo, All rights reserved</p>
                </div>
                <div className='flex items-center justify-end'>
                    <div className='text-center space-y-2 w-40'>
                        <p className='hover:text-gray-600 cursor-pointer transition'>Home</p>
                        <p className='hover:text-gray-600 cursor-pointer transition'>My Project</p>
                        <p className='hover:text-gray-600 cursor-pointer transition'>Contact</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Footer