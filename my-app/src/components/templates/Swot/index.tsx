import SwotList from '@/components/molecules/SwotList'
import React from 'react'

const Swot = () => {
  return (
    <div className='text-white rounded-xl border border-1 border-white text-white py-10 my-8 px-8 gap-10 flex flex-col'>
      <h1 className='text-4xl font-bold flex justify-center'>SWOT Analysis</h1>
      <div>
        <SwotList
          data={[
            {
              title: "Strengths", items: [
                "Memiliki tampilan antarmuka (UI) yang sederhana dan mudah dipahami oleh pengguna.",
                "Mengintegrasikan fitur pembelajaran dan manajemen PKL dalam satu platform.",
                "Dapat digunakan oleh dua jenis pengguna utama: siswa dan karyawan (admin)."
              ]
            },
            {
              title: "Weakness", items: [
                "Beberapa fitur lanjutan, seperti notifikasi real-time atau integrasi cloud, masih perlu dikembangkan.",
                "Tampilan UI pada beberapa bagian masih perlu penyesuaian agar lebih konsisten dengan design system.",
                "Belum ada fitur analitik yang menampilkan progres belajar atau aktivitas siswa secara detail."
              ]
            },
            {
              title: "Oportunities", items: [
                "Mendukung perkembangan tren pembelajaran digital yang makin populer di kalangan pelajar dan tenaga pendidik.",
                "Adanya dukungan dari pihak sekolah dan guru membuka peluang kolaborasi dalam pengembangan konten belajar.",
                "Potensi ekspansi ke sekolah lain atau lembaga pelatihan yang ingin digitalisasi sistem pembelajaran mereka."
              ]
            },
            {
              title: "Threats", items: [
                "Persaingan dengan platform e-learning lain yang sudah lebih dulu populer.",
                "Perubahan kebutuhan pengguna atau kebijakan sekolah dapat memengaruhi arah pengembangan aplikasi.",
                "Risiko keamanan data dan privasi pengguna jika sistem belum sepenuhnya optimal."
              ]
            }
          ]}
        />
      </div>
    </div>
  )
}

export default Swot