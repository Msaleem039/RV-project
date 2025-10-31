import FacebookIcon from '@/assets/custom-icons/FacebookIcon';
import InstagramIcon from '@/assets/custom-icons/InstagramIcon';
import SendMailIcon from '@/assets/custom-icons/SendMailIcon';
import WhatsappIcon from '@/assets/custom-icons/WhatsappIcon';
import YoutubeIcon from '@/assets/custom-icons/YoutubeIcon';
import { Facebook, Instagram, Youtube, Send, MessageCircle } from 'lucide-react';
import { useRouter } from 'next/router';
import { usePathname } from 'next/navigation';
import { LeftArrowIcon } from '@/assets/icons/icons';
import AIChatIcon from '@/assets/custom-icons/AIChatIcon';
import { useState, useRef, useEffect } from 'react';

type FooterProps = { openChat: () => void; setChatType: (type: 'general' | 'sell') => void };
export default function Footer({ openChat, setChatType }: FooterProps) {
  const router = typeof window !== 'undefined' ? require('next/navigation').useRouter() : null;
  const pathname = typeof window !== 'undefined' ? require('next/navigation').usePathname() : null;
  const [showFooterButtons, setShowFooterButtons] = useState(false);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLButtonElement>(null);

  // Close buttons on outside click
  useEffect(() => {
    if (!showFooterButtons) return;
    function handleClickOutside(event: MouseEvent) {
      const btns = buttonsRef.current;
      const icon = iconRef.current;
      if (
        btns && !btns.contains(event.target as Node) &&
        icon && !icon.contains(event.target as Node)
      ) {
        setShowFooterButtons(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showFooterButtons]);

  // Handler for smooth scroll or navigation
  const handleFooterNav = (hash: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (typeof window === 'undefined') return;
    if (typeof window.location !== 'undefined' && window.location.pathname === '/' && document.querySelector(hash)) {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/' + hash;
    }
  };

  const quickLinks = [
    { name: 'About', href: '#about-us', onClick: handleFooterNav('#about-us') },
    { name: 'Services', href: '#benefits', onClick: handleFooterNav('#benefits') },
    // { name: 'Blog', href: '#' },
    { name: 'Contact', href: '/contact-us' },
  ];

  const customerService = [
    { name: 'Address', href: '#' },
    { name: 'Phone Number', href: '#' },
    { name: 'Support', href: '#' },
    { name: 'Disclaimer', href: '#' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: <FacebookIcon size={20} />, href: '#' },
    { name: 'Instagram', icon: <InstagramIcon size={20} />, href: '#' },
    { name: 'WhatsApp', icon: <WhatsappIcon />, href: '#' },
    { name: 'YouTube', icon: <YoutubeIcon size={20} />, href: '#' },
  ];

  return (
    <>
      <footer className="bg-dark-300 text-white">
        <div className="container mx-auto pt-24 pb-5 ">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Description & Social */}
            <div>
              <p className="text-white mb-6 text-sm  ">
                Our advanced digital process handles everything from first contact to RV drop-off with ease and accuracy.
              </p>
              <div className="flex space-x-4 mt-8">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="w-11 h-11  rounded-full flex items-center justify-center bg-primary-500 hover:bg-primary-500/80  transition-colors duration-200"
                    aria-label={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-base font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name} className="flex items-center space-x-3">
                    <LeftArrowIcon />

                    {link.onClick ? (
                      <a
                        href={link.href}
                        onClick={link.onClick}
                        className="text-white hover:text-[#FFB347] transition-colors duration-200 text-sm cursor-pointer"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <a
                        href={link.href}
                        className="text-white hover:text-[#FFB347] transition-colors duration-200 text-sm"
                      >
                        {link.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div >
              <h3 className="text-base font-semibold mb-4">Customer Service</h3>
              <div className="flex items-start gap-3 mb-6">
                {/* <span className="text-[#FFB347] mt-1 font-semibold">&gt;</span> */}
                <div className='mt-[0.4375rem]'>
                  <LeftArrowIcon />

                </div>
                <div>
                  <div className="font-semibold text-[0.875rem] text-white mb-1">Address</div>
                  <div className="text-white text-sm">6391 Elgin St. Celina, Delaware</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                {/* <span className="text-[#FFB347] mt-1 font-semibold">&gt;</span> */}
                <LeftArrowIcon />
                <div>
                  <div className="font-semibold text-[0.875rem] text-white mb-1">Phone Number</div>
                  <div className="text-white text-sm">(629) 555-0129</div>
                </div>
              </div>
            </div>

            {/* Subscribe Newsletter */}
            <div>
              <h3 className="text-base font-semibold mb-4">Subscribe Newsletter</h3>
              <p className="text-white mb-8 text-sm">
                Subscribe our Newsletter for future
                Updates
              </p>
              <form className="flex">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="rounded-l-md px-4 py-3 bg-white text-dark-950 focus:outline-none w-full text-sm"
                />
                <button
                  type="submit"
                  className="bg-primary-500 hover:bg-primary-500/80 px-5 rounded-r-md flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  <SendMailIcon />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* <div className="right-32 mr-6 flex flex-col items-end gap-2 pb-6 z-50">
  <button
    className="border border-primary-500 text-white bg-transparent rounded-tr-[1rem] rounded-bl-[1rem] rounded-tl-[0.5rem] rounded-br-none px-2 py-2 text-[0.7844rem] font-semibold transition hover:bg-primary-500/10"
    style={{ minWidth: '7.5rem' }}
  >
    General Enquiries
  </button>
  <button
    className="border border-primary-500 text-white bg-transparent rounded-tr-[1rem] rounded-bl-[1rem] rounded-tl-[0.5rem] rounded-br-none px-2 py-2 text-[0.7844rem] font-semibold transition hover:bg-primary-500/10"
    style={{ minWidth: '7.5rem' }}
  >
    Sell Your RV
  </button>
</div> */}

        {/* Bottom Bar */}
        {/* <div className="bg-dark-300 py-6"> */}
   

        {/* </div> */}
        {/* Floating Footer Buttons */}
        {showFooterButtons && (
          <div
            ref={buttonsRef}
            className="fixed flex flex-col items-end gap-2 z-50 right-5 md:right-6 animate-fade-in transition-all duration-300 pointer-events-auto"
            style={{ bottom: '5.5rem' }}
          >
            <button
              className="border border-primary-500 text-primary-500  bg-transparent rounded-tr-[1rem] rounded-bl-[1rem] rounded-tl-[0.5rem] rounded-br-none px-4 py-2 text-[0.7844rem] font-semibold transition hover:bg-primary-500/10 min-w-[7.5rem]"
              onClick={() => { setShowFooterButtons(false); setChatType('general'); openChat(); }}
            >
              General Enquiries
            </button>
            <button
              className="border border-primary-500 text-primary-500 bg-transparent  rounded-tr-[1rem] rounded-bl-[1rem] rounded-tl-[0.5rem] rounded-br-none px-8 py-2 text-[0.7844rem] font-semibold transition hover:bg-primary-500/10 min-w-[7.5rem]"
              onClick={() => { setShowFooterButtons(false); setChatType('sell'); openChat(); }}
            >
              Sell Your RV
            </button>
          </div>
        )}
        {/* AIChatIcon Button - fixed at bottom right above the bottom bar */}
      <div className='pt-28'>
      <button
          ref={iconRef}
          onClick={() => setShowFooterButtons(v => !v)}
          className="fixed z-50 right-5 md:right-1 bottom-7 bg-primary-500 hover:bg-primary-500/80 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 "
          // style={{ marginTop: '6rem' }}
        >
          <AIChatIcon />
        </button>
      </div>

      <div className="text-center text-white text-sm pt-4 pb-2">
            Design and Developed by{' '}
            <a
              href="https://senewtech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-semibold"
            >
              Senew Tech
            </a>
          </div>
      </footer>
      {/* General Enquiries & Sell Your RV Buttons - bottom right */}

    </>
  );
}