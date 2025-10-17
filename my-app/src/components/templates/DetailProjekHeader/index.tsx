import DesignProcess from '@/components/molecules/DesignProcess';
import Image from 'next/image';
import React from 'react';
import StyleSection from '../styleGuide';
import Showcase from '@/components/organisms/Showcase';
import { CalendarSearch } from 'lucide-react';
import Showcase2 from '@/components/organisms/Showcase2';
import Footer from '@/components/templates/Footer';
import Swot from '../Swot';

const DetailProjekHeader = () => {
    return (
        <div className='py-8 mx-13'>
            <div className='text-white flex flex-row gap-170'>
                <div className='flex flex-row gap-3 pt-5 items-center'>
                    <Image src="/Vector.svg" alt="image-logo" width={33} height={21} />
                    <p className='text-3xl font-normal'>Sawala Learnhub</p>
                </div>
                <div className='flex flex-row gap-3 pt-5'>
                    <p className='text-2xl font-normal'>Tools Used :</p>
                    <Image src='/figma.svg' alt='Image-Figma' width={33.33} height={50} />
                </div>
            </div>
            <div className=' text-white flex flex-row gap-66'>
                <div className='text-white pt-5 flex flex-col'>
                    <h1 className='text-4xl font-bold'>Community Apps</h1>
                    <p className='w-[60%]'>A modern learning hub for managing assignments, tracking progress, and enhancing collaboration.</p>
                </div>
                <div className='text-white pt-5 flex flex-col gap-3'>
                    <p className='text-2xl font-normal'>Duration :</p>
                    <p className='text-xl font-normal'>6 Aug - 22 Aug</p>
                </div>
            </div>
            <div className='rounded-xl border border-1 border-white text-white py-10 my-8'>
                <h1 className='px-8 text-4xl flex justify-center font-bold pb-10'>UI/UX Case</h1>
                <div className=''>
                    <Showcase
                        title="Product Overview"
                        description={["Sawala LearnHub is a digital platform designed to support internship programs (PKL). The app helps students, mentors, and employees to manage tasks, share learning resources, and document internship progress in one centralized place.", "With features such as task management, knowledge archive, user posts & media sharing, and role-based access (student, mentor, employee), Sawala LearnHub creates a more organized, transparent, and collaborative learning experience."]}
                        imageSrc="/mockup4.svg"
                        imageAlt="image-mockup"
                        imageWidth={200}
                        imageHeight={368}
                    />
                    <Showcase2
                        title="Goals"
                        description={["Create a user-friendly platform that simplifies task management and progress tracking for students during their internships.", "Facilitate better communication and collaboration between students, mentors, and employees through integrated features.", "Provide easy access to learning resources and documentation to enhance the overall internship experience."]}
                        imageSrc="/mockup1.svg"
                        imageAlt="image-mockup"
                        imageWidth={296}
                        imageHeight={368}
                    />
                    <Showcase
                        title="Challenges"
                        description={["Designing an intuitive interface that caters to the needs of different user roles (students, mentors, employees) while ensuring ease of use.", "Incorporating features that effectively support task management, resource sharing, and progress tracking without overwhelming users.", "Ensuring the platform is accessible and responsive across various devices to accommodate users' preferences."]}
                        imageSrc="/mockup3.svg"
                        imageAlt="image-mockup"
                        imageWidth={200}
                        imageHeight={368}
                    />
                    <div className='py-10 px-10'>
                        <DesignProcess />
                    </div>
                    <Showcase2
                        title="Challenges"
                        description={["Designing an intuitive interface that caters to the needs of different user roles (students, mentors, employees) while ensuring ease of use.", "Incorporating features that effectively support task management, resource sharing, and progress tracking without overwhelming users.", "Ensuring the platform is accessible and responsive across various devices to accommodate users' preferences."]}
                        imageSrc="/mockup1.svg"
                        imageAlt="image-mockup"
                        imageWidth={296}
                        imageHeight={368}
                    />
                    <Showcase
                        title="Final Result"
                        description={["Sawala LearnHub successfully delivers a comprehensive platform that addresses the needs of students, mentors, and employees involved in internship programs. The user-friendly interface and well-integrated features facilitate efficient task management, resource sharing, and progress tracking.", "The platform's role-based access ensures that each user has the appropriate tools and information to support their specific responsibilities, enhancing collaboration and communication among all parties.", "Overall, Sawala LearnHub significantly improves the internship experience by providing a centralized hub for learning and development."]}
                        imageSrc="/mockup2.svg"
                        imageAlt="image-mockup"
                        imageWidth={200}
                        imageHeight={368}
                    />
                </div>
            </div>
            <div>
                <StyleSection />
                <Swot/>
            </div>
            <Footer />
        </div>
    )
}

export default DetailProjekHeader