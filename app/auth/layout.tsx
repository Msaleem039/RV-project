import React from 'react'
import backgroundImage from '@/assets/images/Bg.png';
// import { Poppins } from 'next/font/google';
 
// const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    // <div className={`min-h-screen w-full flex items-center justify-center  ${poppins.className}`}>
    <div className="min-h-screen w-full flex items-center justify-center">

      <div className="w-full  min-h-screen    flex overflow-hidden shadow-xl">
        {/* Left: Branding */}
        <div className="flex-1  flex-col justify-center px-12 py-10  relative min-h-screen hidden md:flex" style={{
          backgroundImage: `url(${backgroundImage.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundBlendMode: 'multiply',
          width: '100%',
          height: '100%',
        }}>
          <div>
            <h2 className="text-4xl font-medium mb-4 text-gray-300"
              // style={{ fontFamily: '"IBM Plex Sans", sans-serif' }}
            >Go RV</h2>
            <p className="text-base font-medium text-gray-300/70 mb-8 max-w-md">
            Our advanced digital process handles everything from first contact to RV drop-off with ease and accuracy.
            </p>
            {/* <button className="bg-[#111827] text-white px-6 py-2 rounded-full text-sm font-medium shadow hover:bg-[#222] transition">Read More</button> */}
          </div>
        
        </div>
        {/* Right: Login Form */}
        <div className="flex-1 flex flex-col justify-center px-10 py-10 bg-white">
          {children}
        </div>
      </div>
    </div>
  )
}

export default layout