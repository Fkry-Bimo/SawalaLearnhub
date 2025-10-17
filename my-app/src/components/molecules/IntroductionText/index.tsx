import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import CardLarge from '../Card/Card4';
import CardSmall2 from '../Card/Card3';
import Card1 from '@/components/molecules/Card/Card1';
import Card3 from '../Card/Card3';
import Card4 from '../Card/Card4';
import Card2 from '../Card/Card2';

const Introduction = () => {
    return (
        <div className='border-1 rounded-2xl py-8'>
            <div className='flex gap-10 px-8'>
                <div className=''>
                    <Image src="/bimo.png"
                        alt='image-bimo'
                        width={593.5}
                        height={654}
                        className='rounded-2xl' />
                </div>
                <div className='w-[50%]'>
                    <h1 className='text-white text-4xl font-extrabold mb-1 text-8xl mb-[-1px]'>Hello!</h1>
                    <p className='text-gray-300 leading-6 pb-5'>
                        I’m Bimo, a passionate UI/UX enthusiast and web developer. I love
                        creating clean, functional, and creative digital experiences that
                        make people's lives easier. I have experience working on various
                        projects, from building simple websites to designing full-scale
                        applications. My focus is on combining design and functionality, so
                        every product not only looks good but also works seamlessly.
                        <br />
                        Let’s build something awesome together!
                    </p>
                    <div className='gap-3 flex items-center'>
                        <div>
                            <Button className='px-[30px] rounded-full bg-white text-black hover:bg-gray-400 cursor-pointer hover:text-white'>My Project</Button>
                        </div>
                        <div>
                            <Button className='px-[30px] rounded-full bg-transparent border border-white hover:bg-white hover:text-black cursor-pointer'>Contact Me</Button>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex'>
                <div className='pt-8 flex flex-col gap-8'>
                    <Card1/>
                    <Card2/>
                </div>
                <div className='pt-8 gap-8 flex flex-col'>
                    <Card3/>
                    <Card4/>
                </div>
            </div>
        </div>

    )
}

export default Introduction