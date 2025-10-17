import Image from 'next/image';
import React from 'react';

interface ShowcaseProps {
    title: string;
    description: string[];
    imageSrc: string;
    imageAlt?: string;
    imageWidth?:  number;
    imageHeight?:  number;
}

const Showcase: React.FC<ShowcaseProps> = ({
    title,
    description,
    imageSrc,
    imageAlt = 'image-mockup',
    imageWidth ,
    imageHeight ,
}) => {
    return (
        <div className='flex flex-row px-8 items-center gap-10'>
            <div className='flex gap-6 w-1/4 pl-10'>
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    width={imageWidth}
                    height={imageHeight}
                    className='drop-shadow-lg object-contain'
                />
            </div>
            <div className='w-3/4'>
                <h2 className='text-3xl font-bold'>{title}</h2>
                {description.map((desc, idx) => (
                    <p key={idx} className={idx === 0 ? 'pb-5' : ''}>{desc}</p>
                ))}
            </div>
        </div>
    );
};

export default Showcase;