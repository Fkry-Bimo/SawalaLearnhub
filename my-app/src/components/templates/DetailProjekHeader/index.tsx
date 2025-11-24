import DesignProcess from '@/components/molecules/DesignProcess';
import Image from 'next/image';
import React from 'react';
import StyleSection from '../styleGuide';
import Showcase from '@/components/organisms/Showcase';
import Showcase2 from '@/components/organisms/Showcase2';
import Footer from '@/components/templates/Footer';
import Swot from '../Swot';
import VisualDesignSL from '@/components/molecules/VisualDesignSL';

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
                        description={["Sawala LearnHub adalah aplikasi berbasis komunitas yang dirancang untuk mempermudah proses pembelajaran dan kolaborasi antara siswa PKL, mentor, dan karyawan perusahaan. Platform ini berfokus pada manajemen aktivitas selama masa magang, berbagi pengetahuan, dan komunikasi antaranggota secara efisien."]}
                        imageSrc="/mockup4.svg"
                        imageAlt="image-mockup"
                        imageWidth={200}
                        imageHeight={368}
                    />
                    <Showcase2
                        title="Problem Statement & Approach"
                        description={["Selama pelaksanaan PKL, banyak siswa kesulitan mengatur tugas harian, melaporkan progres, dan berkomunikasi dengan mentor perusahaan. Prosesnya sering dilakukan lewat chat pribadi atau dokumen terpisah, bikin data susah dilacak dan progress sulit dimonitor. Sementara itu, mentor dan karyawan juga butuh sistem yang rapi buat memantau siswa, memberi evaluasi, dan berbagi pengetahuan — tanpa harus ribet lewat banyak platform.", "Untuk mengatasi masalah tersebut, Sawala LearnHub dikembangkan sebagai platform pembelajaran dan monitoring berbasis komunitas yang menghubungkan siswa PKL dengan mentor dan karyawan perusahaan. Melalui fitur seperti Task Management, Knowledge Sharing, Resources Learning, dan User Management, aplikasi ini membantu semua pihak berinteraksi dengan efisien dalam satu ekosistem."]}
                        imageSrc="/mockup1.svg"
                        imageAlt="image-mockup"
                        imageWidth={296}
                        imageHeight={368}
                    />
                    <Showcase
                        title="Target Audience"
                        description={["Aplikasi Sawala LearnHub ditujukan untuk dua jenis pengguna utama, yaitu siswa PKL dan karyawan. Siswa PKL menggunakan aplikasi ini untuk mengunggah tugas, melihat progress kegiatan magang, serta mengakses sumber pembelajaran. Sementara itu, karyawan berperan sebagai pembimbing sekaligus admin yang memantau aktivitas siswa, memberikan tugas, meninjau hasil kerja, dan melakukan verifikasi akun. Dengan dua peran ini, Sawala LearnHub membantu menciptakan komunikasi dan pengelolaan kegiatan PKL yang lebih terstruktur dan efisien."]}
                        imageSrc="/mockup3.svg"
                        imageAlt="image-mockup"
                        imageWidth={200}
                        imageHeight={368}
                    />
                    <div className='py-10 px-10'>
                        <DesignProcess />
                    </div>
                    <Showcase2
                        title="Need"
                        description={["Siswa membutuhkan platform yang dapat memudahkan mereka dalam mengakses informasi seputar PKL, mengumpulkan tugas, dan berinteraksi dengan pembimbing secara efisien tanpa harus bertatap muka langsung.","Sementara itu, karyawan atau admin membutuhkan sistem yang membantu mereka memantau aktivitas siswa, memeriksa laporan, serta mengelola data PKL dengan cepat dan terorganisir dalam satu platform terpusat."]}
                        imageSrc="/mockup1.svg"
                        imageAlt="image-mockup"
                        imageWidth={296}
                        imageHeight={368}
                    />
                    <Showcase
                        title="Goal"
                        description={["Tujuan utama dari aplikasi Sawala LearnHub adalah menciptakan platform pembelajaran dan pengelolaan PKL yang efisien bagi siswa dan karyawan. Bagi siswa, aplikasi ini bertujuan membantu mereka belajar, mengumpulkan tugas, dan memantau progres PKL dengan mudah.","Sedangkan bagi karyawan atau admin, aplikasinya mempermudah proses pengelolaan data, pemantauan aktivitas siswa, serta komunikasi antar pihak secara terstruktur dan efisien."]}
                        imageSrc="/mockup2.svg"
                        imageAlt="image-mockup"
                        imageWidth={200}
                        imageHeight={368}
                    />
                </div>
            </div>
            <div>
                <StyleSection />
                <VisualDesignSL/>
                <Swot/>
            </div>
            <Footer />
        </div>
    )
}

export default DetailProjekHeader