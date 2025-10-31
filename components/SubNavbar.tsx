'use client';
import React, { useState } from 'react'
import { navigationItems } from './Hero';
import Link from 'next/link';
import SearchIcon from '@/assets/custom-icons/SearchIcon';
import { Menu, X } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

const SubNavbar = ({ isContactUs = false }: { isContactUs?: boolean }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const router = useRouter();
    const pathname = usePathname();

    const handleNavClick = (item: { name: string; href: string }) => (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        setIsMenuOpen(false);
        if (item.href === '/') {
            e.preventDefault();
            router.push('/');
        } else if (item.href === '/rv/consign-detail') {
            e.preventDefault();
            router.push('/rv/consign-detail');
        } else if (item.href.startsWith('#')) {
            e.preventDefault();
            if (pathname === '/') {
                const el = document.querySelector(item.href);
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                }
            } else {
                // Go to home with hash
                router.push('/' + item.href);
            }
        } else {
            // fallback: normal navigation
            // router.push(item.href);
        }
    };

    return (
        <>
            {!isContactUs && <div className="absolute top-0 left-0 w-full h-32 z-10 pointer-events-none" style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0))' }} />}
            <header className="md:hidden absolute top-0 left-0 w-full flex items-center justify-between px-4 py-4 z-30">
                <div className="text-xl font-bold text-primary-500">
                    {/* RV */}
                </div>
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="inline-flex items-center justify-center p-2 rounded-lg text-white bg-primary-500"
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
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        className={`text-lg font-semibold uppercase tracking-wide ${isActive ? 'text-primary-500' : 'text-white hover:text-primary-500'}`}
                                        onClick={handleNavClick(item)}
                                    >
                                        {item.name}
                                    </a>
                                );
                            })}
                        </nav>
                    </div>
                )}
            </header>
            <header className="  w-full   text-white z-20 border-b border-white/60 py-4 hidden md:block">

                {/* Main Navigation */}
                <div className="container mx-auto !px-0">
                    <div className="flex items-center justify-end gap-6 ">

                        <div className="hidden md:block">
                            <div className=" flex items-baseline space-x-3">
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
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            className={`px-3 py-2 text-sm font-semibold transition-colors duration-200 uppercase tracking-wide ${isActive ? 'text-primary-500' : 'text-white hover:text-primary-500'}`}
                                            onClick={handleNavClick(item)}
                                        >
                                            {item.name}
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                        <div className="hidden md:flex  items-center gap-2 mx-6">
                            {/* <div className='px-4' >

                                <SearchIcon />
                            </div> */}
                            {/* <button className="bg-primary-500 hover:bg-primary-500/80 text-white px-6 py-3 rounded font-semibold transition-colors duration-200 uppercase text-sm">
                                <Link href="/rv/consign-detail">
                                    Sell Your RV
                                </Link>
                            </button> */}
                        </div>

                    </div>
                </div>

            </header>
        </>
    )
}

export default SubNavbar