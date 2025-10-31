"use client";
import { useState } from 'react';
import { MessageSquare, UserCheck, FileText, Users, Upload, Calendar } from 'lucide-react';
import Image from 'next/image';
import foto from '../assets/images/foto.png';
import magicBg from '../assets/images/magicBg.png';
import Badge from './core/Badge';
import Heading from './core/Heading';
import SubTitle from './core/SubTitle';
import CheckIcon from '@/assets/custom-icons/CheckIcon';

const phases = [
  {
    id: 1,
    icon: MessageSquare,
    heading: 'Lead Generation',
    description:
      'Our automated system handles initial qualification and collects basic RV details instantly.',
    checklist: [
      'Immediate automated response',
      'Smart qualification questions',
      'Real-time market data analysis',
      'Preliminary value estimation',
    ],
  },
  {
    id: 2,
    icon: UserCheck,
    heading: 'Chatbot Qualification',
    description:
      'Our AI chatbot asks targeted questions to qualify leads and gather essential RV information, ensuring only serious and relevant inquiries move forward.',
    checklist: [
      'Conversational qualification',
      'Instant feedback to users',
      'Data validation and enrichment',
      'Seamless handoff to next phase',
    ],
  },
  {
    id: 3,
    icon: FileText,
    heading: 'Info Packet Access Page',
    description:
      'Users receive a comprehensive information packet with pricing guides, process details, and next steps, all tailored to their RV type and needs.',
    checklist: [
      'Personalized info packets',
      'Transparent pricing guides',
      'Step-by-step process overview',
      'Downloadable resources',
    ],
  },
  {
    id: 4,
    icon: Users,
    heading: 'VA Engagement Page',
    description:
      'A dedicated engagement page connects users with our virtual assistants for further questions, scheduling, and personalized support.',
    checklist: [
      'Direct VA chat support',
      'Appointment scheduling',
      'Custom Q&A',
      'Guided next steps',
    ],
  },
  {
    id: 5,
    icon: Upload,
    heading: 'Document Upload Portal',
    description:
      'A secure portal for uploading required RV documents and photos, ensuring privacy and compliance throughout the process.',
    checklist: [
      'Encrypted uploads',
      'Easy drag-and-drop interface',
      'Instant confirmation',
      'Privacy guaranteed',
    ],
  },
  {
    id: 6,
    icon: Calendar,
    heading: 'Schedule Inspection',
    description:
      'Users can schedule a professional inspection or arrange a convenient drop-off, with reminders and support provided every step of the way.',
    checklist: [
      'Flexible scheduling',
      'Professional inspectors',
      'Automated reminders',
      'Secure drop-off locations',
    ],
  },
];

export default function ProcessSection() {
  const [selected, setSelected] = useState(0);
  const phase = phases[selected];

  return (
    <section
      className="py-20 relative  overflow-hidden "
      style={{ position: 'relative', backgroundImage: `url(${magicBg.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
       
      <div className="  container mx-auto  relative z-10">
        <div className="text-center mb-16">
      
        <Badge theme="light"> 
            OUR PROCESS
          </Badge>
          <Heading theme='light'>
          How We Get Things Done
          </Heading>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Phases Grid */}
          <div className="grid grid-cols-1  sm:grid-cols-2 gap-6">
            {phases.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setSelected(idx)}
                className={`flex flex-row md:flex-col items-center md:items-start p-6 rounded-lg  shadow-lg transition-all duration-200   text-left   justify-start md:justify-between focus:outline-none ${
                  selected === idx
                    ? 'bg-dark-50   text-white shadow-lg scale-105'
                    : 'bg-white   text-dark-950  hover:shadow-md'
                } animate-fade-in`}
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="flex items-center mb-2">
                  
                  <div className={`w-10 h-10 flex items-center justify-center rounded-lg mr-3 text-white bg-primary-500 text-base font-medium `}> 
                  {String(p.id).padStart(2, '0')}
                  </div>
                </div>
                <div className="font-semibold text-base  ">
                  {p.heading}
                </div>
              </button>
            ))}
          </div>
          {/* Right: Phase Details */}
          <div className="p-4 md:p-10 relative animate-fade-in min-h-[420px] flex flex-col justify-between">
            <div>
              <Badge theme="light"> 
                PHASE {phase.id}
              </Badge>
              <Heading theme='light'>{phase.heading}</Heading>

              <SubTitle theme='light'>{phase.description}</SubTitle>
              <ul className="mb-6 space-y-3">
                {phase.checklist.map((item, i) => (
                  <li key={i} className="flex items-center space-x-2">
                    <span className="  text-dark-50"><CheckIcon /></span>
                    <span className="text-dark-100 text-base font-normal">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="w-full flex justify-center md:justify-end">
              <Image
                src={foto}
                alt={phase.heading}
                className="  object-cover w-full relative md:absolute md:bottom-[-70px] md:bottom-0 right-0 lg:right-[-100px]  md:w-[250px] lg:w-[320px]"
              
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}