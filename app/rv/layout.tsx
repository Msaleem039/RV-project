'use client';
import '../globals.css';
import Header from '../../components/Header';
import Image from 'next/image';
import heroBg from '../../assets/images/hero-bg.png';
import { navigationItems } from '@/components/Hero';
import SearchIcon from '@/assets/custom-icons/SearchIcon';
import Link from 'next/link';
import SubNavbar from '@/components/SubNavbar';
import Heading from '@/components/core/Heading';
import SubTitle from '@/components/core/SubTitle';

export default function ConsignLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen w-full relative bg-black">

            <Header />

            <main className="w-full flex flex-col items-center justify-center   pb-12 px-2"
                style={{
                    backgroundImage: `url(${heroBg.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    height: '100%'
                }}
            >
                <SubNavbar />
                <div className="w-full max-w-full md:lg:max-w-[85%] lg:max-w-[70%] mx-auto mt-24 md:mt-10 mb-10">
                    <div className="flex flex-col justify-center items-center">
                        <span className="inline-flex items-center mb-3 text-xs md:text-sm font-medium uppercase text-white">
                            <span className="h-1 w-6 bg-primary-500 mr-3"></span>
                            Start Consign Now
                        </span>
                        <Heading theme="dark" className="text-5xl">RV Consignment</Heading>
                        <SubTitle theme="dark" className="text-base text-center">
                            Our revolutionary AI and virtual assistant technology handles everything from first contact to RV drop-off.
                        </SubTitle>
                    </div>
                    <div className=" bg-dark-200/40 p-4 md:p-8 rounded-2xl">

                        {/* Step Content */}
                        <div className="mt-6">
                            {children}
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
} 