'use client';
import Image from 'next/image';
import foto from '../assets/images/rvcar-img.jpg';
import bg from '../assets/images/hero-bg.png';
import { Star, Phone, Mail, Menu, X, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { useState } from 'react';
import SearchIcon from '@/assets/custom-icons/SearchIcon';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export const navigationItems = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '#about-us' },
  { name: 'Sell Your RV', href: '/rv/sell-your-rv' },

  // { name: 'Services', href: '#benefits' },
  { name: 'Faq', href: '/faq' },
  { name: 'Contact Us', href: '/contact-us' },


  // { name: 'CONSIGN NOW', href: '/rv/consign-detail' },
];
export default function Hero() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  

  return (
    <section
      className="relative flex flex-col lg:flex-row items-stretch overflow-hidden "
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        width: '100%',
        height: '100%',
      }}
    >
      {/* Mobile Navbar */}
      <header className="lg:hidden absolute top-0 left-0 w-full flex items-center justify-between px-4 py-4 z-30">
        <div className="text-xl font-bold text-primary-500">
          {/* RV */}
          </div>
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="inline-flex items-center justify-center p-1 rounded-lg text-dark-50 bg-primary-500"
        >
          {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
        {/* Mobile Menu Drawer */}
        {isMenuOpen && (
          <div className="fixed inset-0 bg-black/70 z-40 flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 bg-dark-950">
              <div className="text-xl font-bold text-primary-500">RV</div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="inline-flex items-center justify-center p-2 rounded-md text-white"
              >
                <X className="w-7 h-7" />
              </button>
            </div>
            <nav className="flex flex-col space-y-6 px-8 py-8 bg-dark-950 flex-1">
              {navigationItems.map((item) => {
                let isActive = false;
                if (item.href === '/') {
                  isActive = pathname === '/' || pathname === '';
                } else if (item.href.startsWith('#')) {
                  isActive = pathname === '/' && typeof window !== 'undefined' && window.location.hash === item.href;
                } else {
                  isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                }
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`text-lg font-semibold uppercase tracking-wide ${isActive ? 'text-primary-500' : 'text-white hover:text-primary-500'}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>
   {/* Left Side */}
      <div className="relative z-10 flex flex-col items-center justify-center w-full lg:w-3/5 2xl:w-1/2 md:items-start md:justify-center">
        <div className="relative z-10 px-4 pt-28 pb-8 md:px-20 md:py-32 w-full flex flex-col items-center lg:items-start justify-center md:bg-transparent rounded-b-3xl md:rounded-none shadow-lg md:shadow-none mx-auto lg:ml-[5%] xl:ml-[6%] 2xl:ml-[18%] max-w-xl lg:max-w-2xl">
          <div className='flex items-center justify-center lg:justify-start w-full'>
            <span className="inline-flex items-center mb-4 text-[0.82rem] md:text-sm font-medium uppercase text-white whitespace-nowrap">
              <span className="h-1 w-6 bg-primary-500 mr-3"></span>
              Digitally Streamlined Consignment Process
            </span>
          </div>
          <h1 className="text-[2.28rem] md:text-[3.125rem] font-semibold text-white text-center lg:text-left leading-tight max-w-full flex flex-wrap items-center gap-x-2">
            Sell Your RV
            <span className="font-normal whitespace-nowrap">with Zero Hassle</span>
          </h1>
          <p className="text-base text-white my-4 max-w-md text-center lg:text-left">
            Our advanced digital process handles everything from first contact to RV drop-off with ease and accuracy.
          </p>
          <Link href="/rv/sell-your-rv" passHref>
            <button className="bg-primary-500 hover:bg-primary-500/80 text-white px-6 py-3 md:px-8 md:py-4 rounded font-semibold text-sm md:text-base transition-all duration-300 uppercase mb-10 md:w-fit mx-auto md:mx-0">
              Sell Your RV
            </button>
          </Link>


          {/* Trust Row */}
          <div className="flex flex-col md:flex-row items-center justify-center md:justify-start space-y-2 md:space-y-0 md:space-x-6 mt-2">
            <div className="flex -space-x-3 justify-center md:justify-start">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white overflow-hidden">
                <Image src="https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100" width={48} height={48} alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-white overflow-hidden">
                <Image src="https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100" width={48} height={48} alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary-500 flex items-center justify-center text-white text-base font-normal border-2 border-white shadow">3+</div>
            </div>
            <div className='flex flex-row  items-center   gap-2  ' >

            <div className="flex flex-row md:flex-col items-center md:items-start gap-1">
              <div className="flex items-center space-x-1">
                <span className="text-white text-xs md:text-base">4.9</span>
                <span className="text-white text-xs md:text-base">/</span>
                <span className="text-white text-xs md:text-base">5.0</span>
              </div>
              <div className="text-sm text-white uppercase tracking-wide">RATINGS</div>
            </div>
            <div className="flex space-x-1 ml-0 md:ml-2 justify-center md:justify-start">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-4 h-4 fill-[#ffb347] text-[#ffb347]" />
              ))}
            </div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Side: RV Image */}
      <div className="relative flex items-center justify-center w-full lg:w-2/3 xl:w-full 2xl:w-[70%]">
        {/* Top Black Shadow Overlay */}
        <div className="absolute top-0 left-0 w-full h-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0))' }} />
        {/* Navbar at the top of Hero */}
        <header className="absolute top-3 w-full   text-white z-20">

          {/* Main Navigation */}
          <div className="container mx-auto !px-[0%] mdTab:!px-[5%]">
            <div className="flex items-center justify-around h-16">

              <div className="hidden lg:block">
                <div className=" flex items-baseline gap-6">
                  {navigationItems.map((item) => {
                    // For Home, treat both "/" and "" as active
                    // For other items, active if pathname starts with href (for subpages)
                    let isActive = false;
                    if (item.href === '/') {
                      isActive = pathname === '/' || pathname === '';
                    } else if (item.href.startsWith('#')) {
                      isActive = pathname === '/' && typeof window !== 'undefined' && window.location.hash === item.href;
                    } else {
                      isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                    }
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        className={`px-3 py-2 text-sm font-semibold transition-colors duration-200 ${isActive ? 'text-primary-500' : 'text-white hover:text-primary-500'}`}
                      >
                        {item.name}
                      </a>
                    );
                  })}
                </div>
              </div>
              <div className="hidden lg:flex items-center gap-2">
                {/* <div className='px-4' >

                  <SearchIcon />
                </div> */}
                {/* <Link href="/rv/consign-detail">
                  <button className="bg-primary-500 hover:bg-primary-500/90 text-white px-6 py-3 rounded font-semibold transition-colors duration-200 uppercase text-sm">
                    Sell Your RV
                  </button>
                </Link> */}
              </div>

            </div>
          </div>

        </header>
        <div className="relative w-full  h-[700px] md:h-[700px] lg:h-[650px] xl:h-[690px] 2xl:h-[800px] flex items-center justify-end">
          <Image
            src={foto}
            alt="RV Hero"
            className="w-full max-w-none h-full object-cover drop-shadow-2xl"
            style={{ objectPosition: '70% 70%'
             }}
            priority
          />
        </div>
      </div>
    </section>
  );
}