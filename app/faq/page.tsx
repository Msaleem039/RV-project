"use client";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubNavbar from "@/components/SubNavbar";
import heroBg from "@/assets/images/hero-bg.png";
import { useState } from "react";
import { CheckCircle, Zap, DollarSign, UserCheck } from "lucide-react";
import Image from "next/image";
import supportImg from "@/assets/images/faq-img.png";
import Badge from "@/components/core/Badge";
import ChatWidget from '@/components/ChatWidget';

const faqs = [
  {
    question: "How does your consignment process work?",
    answer:
      "We use AI technology to qualify leads, schedule viewings, and maximize your RV's value. Our VAs handle the rest for a fast and stress-free experience.",
  },
  {
    question: "Do I need to pay anything upfront to list my RV?",
    answer:
      "No, there are zero upfront costs. You only pay when your RV sells, with full transparency.",
  },
  {
    question: "How is your platform different from a traditional RV dealership?",
    answer:
      "Our platform uses AI and virtual assistants to streamline the process, provide 24/7 support, and maximize your sale price.",
  },
];

const features = [
  {
    icon: <Zap className="w-7 h-7 text-primary-500" />,
    title: "Smarter Selling with AI Technology",
    desc: "AI matches the right buyer, market, and match your RV with effortless ease.",
  },
  {
    icon: <DollarSign className="w-7 h-7 text-primary-500" />,
    title: "Zero Upfront Costs, Zero Hassle",
    desc: "Start for free and only when your RV sells, with full transparency.",
  },
  {
    icon: <UserCheck className="w-7 h-7 text-primary-500" />,
    title: "Personalized Support at Every Step",
    desc: "Real support handled by VAs, paperwork, and negotiations from start to finish.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatType, setChatType] = useState<'general' | 'sell'>('general');
  const openChat = () => setIsChatOpen(true);
  const closeChat = () => setIsChatOpen(false);

  return (
    <div className="min-h-screen bg-white text-gray-300 flex flex-col">
      <Header />
       <div className=" pb-10 text-center  " style={{
        backgroundImage: `url(${heroBg.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        height: '100%',
      }} >
        <SubNavbar isContactUs={true} />
        <div className="flex flex-col items-center mb-4 pt-24 pb-16">

          <span className="inline-flex items-center mb-4 text-xs md:text-sm font-medium uppercase text-white">
            <span className="h-1 w-6 bg-primary-500 mr-3"></span>
            FAQS
          </span>
          <h1 className=" text-[2.1rem] md:text-[3.125rem] font-semibold text-white ">Frequently Asked Questions</h1>
        </div>
      </div>
      {/* Main Content */}
      <section className="px-10 flex flex-col lg:flex-row items-stretch gap-10 flex-1">
        {/* Left: FAQ Accordion */}
        <div className="flex-1 max-w-2xl mx-auto lg:mx-0 rounded-3xl p-10 flex flex-col justify-center">
          {/* <div className="mb-6"> */}
            {/* <span className="text-primary-500 font-bold text-sm">FAQ</span> */}
            <Badge theme="dark" >FAQ</Badge>
            <h2 className="text-2xl font-semibold mt-2 mb-4 text-gray-300">Frequently Asked Question&apos;s!</h2>
          {/* </div> */}
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="border border-gray-700 rounded-lg bg-white overflow-hidden">
                <button
                  className="w-full flex justify-between items-center px-6 py-4 text-left focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                >
                  <span className="font-medium text-base text-gray-300">{faq.question}</span>
                  <span className="ml-4 text-gray-300 text-xl">{openIndex === idx ? '-' : '+'}</span>
                </button>
                {openIndex === idx && (
                  <div className="px-6 py-4 text-gray-300 bg-primary-500 text-sm border-t border-gray-700">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Center: Circular Image */}
        <div className="flex flex-col items-center justify-center lg:mx-8 my-8 lg:my-0">
          <div className="w-4/5 h-4/5 overflow-hidden flex items-center justify-center bg-white">
            <Image src={supportImg} alt="Support" />
          </div>
        </div>
        {/* Right: Features */}
        <div className="flex-1 max-w-md mx-auto lg:mx-0 flex flex-col gap-8 justify-center">
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start gap-4 bg-white rounded-2xl p-6">
              <div className="mt-1">{feature.icon}</div>
              <div>
                <h3 className="font-semibold text-lg mb-1 text-dark-900">{feature.title}</h3>
                <p className="text-dark-700 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* Footer */}
      <Footer openChat={openChat} setChatType={setChatType} />
      <ChatWidget isOpen={isChatOpen} closeChat={closeChat} chatType={chatType} />
    </div>
  );
} 