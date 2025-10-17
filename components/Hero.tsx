import Image from 'next/image'
import React from 'react'

const Hero = () => {
  return (
      <div className="h-full w-full bg-[#f6f6f6] pt-10">
      {/* container lebar aman di semua device */}
      <div className="container mx-auto px-3 sm:px-6 lg:px-8 ">
        {/* layout responsif: 1 kolom di mobile, 2 kolom di desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-10">

          {/* Kolom teks */}
          <div className="border-1 bg-[#f6f6f6]  rounded-lg p-6 sm:p-8 hover:bg-cyan-400 transition-all duration-300">
            <h1 className="text-xl sm:text-2xl font-semibold mb-3">
              HALLO
            </h1>
            
            <p className="text-gray-700 leading-relaxed">
           Hi, my name is Bagus Rizky Aditama. I’m currently working at Diskominfosand Kota Yogyakarta, where I focus on the Information Technology (IT) field. My work involves managing and supporting digital infrastructure and network systems to enhance public services.
I’m based in Klaten, Indonesia, and I’m passionate about technology, innovation, and continuous learning — especially in networking, software development, and digital transformation.
            </p>
          </div>

          {/* Kolom gambar */}
          <div className="border-1 bg-[#f6f6f6]  rounded-lg p-3 sm:p-6 hover:bg-purple-400 transition-all duration-300">
            {/* Catatan: src harus ada di /public/aaa.jpg → pakai "/aaa.jpg" */}
        <Image
  src="/aaa.jpg"
  alt="Logo"
  width={400}
  height={200}
  className="mx-auto object-contain"
  sizes="(max-width: 1024px) 100vw, 50vw"
  priority
/>
          </div>

        </div>
           
        <div className='flex justify-between items-center'>
        <div className='mt-8 flex flex-row gap-43'>
            <button className='border-1 rounded-lg p-3 sm:p-6 cursor-pointer hover:bg-green-400 transition-all duration-300'> Explore me again ! :)</button>
             
        </div>
            
        </div>
      </div>
    </div>
  );
}

export default Hero