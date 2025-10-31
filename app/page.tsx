'use client';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import BenefitsSection from '@/components/BenefitsSection';
import ProcessSection from '@/components/ProcessSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import { useEffect, useState } from 'react';
 
export default function Home() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const el = document.querySelector(window.location.hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100); // slight delay to ensure DOM is ready
      }
    }
  }, []);
  
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatType, setChatType] = useState<'general' | 'sell'>('general');
  const openChat = () => setIsChatOpen(true);
  const closeChat = () => setIsChatOpen(false);
  
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <AboutSection />
      <BenefitsSection />
      <ProcessSection />
      <ContactSection />
      <Footer openChat={openChat} setChatType={setChatType} />
      <ChatWidget isOpen={isChatOpen} closeChat={closeChat} chatType={chatType} />
    </main>
  );
}