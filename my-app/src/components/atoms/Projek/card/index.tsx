'use client'
import React from 'react';
import Image from 'next/image';
import ProjectTitle from '../title';
import { useRouter } from 'next/navigation';

const ProjectCard: React.FC = () => {
    const router = useRouter();
    const handleCard1Click = () => {
        router.push('/Content1');
    };
    const handleCard2Click = () => {
        router.push('/nusantara-estates');
    };
    return (
        <div className='border border-1 py-5 rounded-2xl text-white px-4 '>
            <ProjectTitle />
            <div className='flex flex-row  overflow-x-auto pb-5'>
                <div className='border rounded-3xl mx-5 p-3 inline-block cursor-pointer' id='card1' onClick={handleCard1Click}>
                    <Image src="/cover2.png"
                        alt='img-cover'
                        width={564}
                        height={374} className='rounded-[18px]' />
                    <div className='p-3 flex flex-col gap-3'>
                        <div className='flex flex-row gap-96 items-center'>
                            <p className='text-2xl font-normal'>UI/UX</p>
                            <Image src="/arrow.png"
                                alt='img-arrow'
                                width={28}
                                height={28}
                            />
                        </div>
                        <div>
                            <p className='text-4xl font-bold'>Sawala Learnhub</p>
                        </div>
                        <div>
                            <p className='text-2xl font-medium'>Duration :</p>
                            <p className='text-xl font-normal'>6 Aug - 22 Aug</p>
                        </div>
                    </div>
                </div>
                <div className='border rounded-3xl mx-5 p-3 inline-block cursor-pointer' id='card2' onClick={handleCard2Click}>
                    <a href="NusantaraEstate">
                        <Image src="/cover.svg"
                        alt='img-cover'
                        width={564}
                        height={374} />
                        <div className='p-3 flex flex-col gap-3'>
                            <div>
                                <div className='flex flex-row gap-96 items-center'>
                                    <p className='text-2xl font-normal'>UI/UX</p>
                                    <Image src="/arrow.png"
                                        alt='img-arrow'
                                        width={28}
                                        height={28}
                                    />
                                </div>
                            </div>
                            <div>
                                <p className='text-4xl font-bold'>Nusantara Estates</p>
                            </div>
                            <div>
                                <p className='text-2xl font-medium'>Duration :</p>
                                <p className='text-xl font-normal'>6 Aug - 22 Aug</p>
                            </div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;