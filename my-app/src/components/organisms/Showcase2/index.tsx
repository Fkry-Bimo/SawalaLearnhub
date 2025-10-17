import Image from 'next/image';
import React from 'react';

interface Showcase2Props {
    title: string;
    description: string[];
    imageSrc: string;
    imageAlt?: string;
    imageWidth?: number;
    imageHeight?: number;
}

const Showcase2: React.FC<Showcase2Props> = ({
    title,
    description,
    imageSrc,
    imageAlt = 'image-mockup',
    imageWidth,
    imageHeight,
}) => {
    return (
        <div className='flex flex-row px-8 items-center my-10'>
            <div className='w-3/4 px-10'>
                <h2 className='text-3xl font-bold'>{title}</h2>
                {description.map((desc, idx) => (
                    <p key={idx} className={idx === 0 ? 'pb-5' : ''}>{desc}</p>
                ))}
            </div>
            <div className='flex gap-6 w-2/4 pl-10'>
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    width={imageWidth}
                    height={imageHeight}
                    className='drop-shadow-lg object-contain'
                />
            </div>
        </div>
    );
};

export default Showcase2;